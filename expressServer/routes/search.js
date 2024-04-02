import express from "express";
import db from "../db/conn.js";

const router = express.Router();

// Search
router.get("/song/:input", async (req, res) => {
  const input = req.params.input;
  const collection = await db.collection("music");
  const results = await collection.aggregate([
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
  ]).toArray();
  res.send(results).status(200);
});

//Geo Search 


export default router;
