import express from "express";
import db from "../db/conn.js";
import { ObjectId } from "mongodb";

const router = express.Router();

router.post("/add", async (req, res) => {
    const trackId = new ObjectId(req.body.id);
    const comment = req.body.comment;
    const music = await db.collection("music");
    const existingDocument = await music.findOne({ _id: trackId });
    console.log(existingDocument);
    try {
        if (!existingDocument) {
            // If the document doesn't exist, insert a new document with the comment field
            await music.insertOne({ _id: trackId, comments: [comment] });
            res.send("New comment document inserted successfully.", 200);
        } else {
            // If the document exists, check if it contains a comments field
            if (!existingDocument.comments) {
                // If comments field doesn't exist, create it and add the comment
                await music.updateOne(
                    { _id: trackId },
                    { $set: { comments: [comment] } }
                );
                res.send("New comment field added and comment inserted successfully.", 200);
            } else {
                // If comments field exists, append the comment to the existing array
                await music.updateOne(
                    { _id: trackId },
                    { $push: { comments: comment } }
                );
                res.send("Comment appended to existing field successfully.", 200);
            }
        }
    } catch (error) {
        res.send("Error adding or appending comment:", 500);
    }
});

export default router;