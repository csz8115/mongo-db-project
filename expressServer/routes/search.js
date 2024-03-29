import express from "express";
import db from "../db/conn.js";

const router = express.Router();

// search 
router.get("/:input", async (req, res) => {
  res.send().status(200);
});

// localSearch
router.get("/localSearch/:input", async (req, res) => {
  const input = req.params.input;
  let collection = await db.collection("music");
  let results = await collection.find({'Track Name': new RegExp('.*'+ input +'.*', 'i')}).toArray();
  res.send(results).status(200);
});

// nameSearch
router.get("/nameSearch/:input", async (req, res) => {
  res.send().status(200);
});

export default router;