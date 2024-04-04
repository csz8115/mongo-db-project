import express from "express";
import db from "../db/conn.js";
import { ObjectId } from "mongodb";

const router = express.Router();

// Comments  
router.get("/comments/:input", async (req, res) => {
  const input = new ObjectId(req.params.input);
  const coll = await db.collection("music");
  const results = await coll.findOne({ _id: input });
  res.send(results).status(200);
});

// Search
router.get("/song/:input", async (req, res) => {
  const input = req.params.input;
  const collection = await db.collection("music");
  const results = await collection
    .aggregate([
      { $match: { "Track Name": new RegExp(".*" + input + ".*", "i") } },
      { $match: { Popularity: { $gt: 0 } } },
      {
        $lookup: {
          from: "countries",
          localField: "Track Name",
          foreignField: "name",
          as: "countryInfo",
        },
      },
      {
        $unwind: {
          path: "$countryInfo",
        },
      },
      {
        $lookup: {
          from: "locations",
          localField: "countryInfo.country",
          foreignField: "country_code",
          as: "locational",
        },
      },
      {
        $group: {
          _id: "$Artist Name(s)", // Group by Track Name to ensure distinctness
          doc: { $first: "$$ROOT" }, // Use the first document encountered in each group for subsequent stages
          Popularity: { $first: "$Popularity" }, // Keep the first Popularity encountered
          countryCodes: { $addToSet: "$countryInfo.country" }, // Accumulate all unique country codes into a list
          locationalInfo: { $addToSet: "$locational" }, // Accumulate all locational info into a list
        },
      },
    ])
    .toArray();
  res.send(results).status(200);
});

//Geo Search
router.get("/location/:input", async (req, res) => {
  const coords = new Array();
  const input = req.params.input;
  const music = await db.collection("music");
  const locations = await db.collection("locations");
  const countries = await db.collection("countries");
  const temporary_location = await db.collection("temporary_location");
  const coordinates = await locations.findOne({ country: input });
  if (coordinates) {
    coords.push(coordinates.longitude);
    coords.push(coordinates.latitude);
  } else {
    res.send("Error 404: Country Not Found").status(404);
  }

  const initialQuery = await music
    .aggregate([
      // { $match: { 'Track Name': new RegExp('.*' + input + '.*', 'i') } },
      // { $match: { 'Popularity': { $gt: 0 } } },
      {
        $lookup: {
          from: "countries",
          localField: "Track Name",
          foreignField: "name",
          as: "countryInfo",
        },
      },
      {
        $unwind: {
          path: "$countryInfo",
        },
      },
      {
        $lookup: {
          from: "locations",
          localField: "countryInfo.country",
          foreignField: "country_code",
          as: "locational",
        },
      },
      {
        $unwind: {
          path: "$locational",
        },
      },
      {
        $group: {
          _id: "$Artist Name(s)", // Group by Track Name to ensure distinctness
          doc: { $first: "$$ROOT" }, // Use the first document encountered in each group for subsequent stages
          Popularity: { $first: "$Popularity" }, // Keep the first Popularity encountered
          countryCodes: { $addToSet: "$countryInfo.country" }, // Accumulate all unique country codes into a list
          locationalInfo: { $addToSet: "$locational" }, // Accumulate all locational info into a list
        },
      },
    ])
    .toArray();
    res.send(initialQuery).status(200);
  await temporary_location.insertMany(initialQuery);
  await temporary_location.updateMany({}, [
    {
      $set: {
        location: {
          $cond: {
            if: {
              $or: [
                { $eq: ["$doc.locational.longitude", ""] },
                { $eq: ["$doc.locational.latitude", ""] },
              ],
            },
            then: null,
            else: {
              type: "Point",
              coordinates: [
                { $arrayElemAt: ["$doc.locational.longitude", 0] },
                { $arrayElemAt: ["$doc.locational.latitude", 0] },
              ],
            },
          },
        },
      },
    },
    {
      $unset: ["longitude", "latitude"], // remove original properties
    },
  ]);

  temporary_location.createIndex({ location: "2dsphere" });
  const results = await temporary_location.find({
    location: {
      $near: {
        $geometry: {
          type: "Point",
          coordinates: coords,
        },
        $maxDistance: 100000, // in meters
      },
    },
  });
  temporary_location.drop();
  res.send(results.toArray()).status(200);
});

export default router;
