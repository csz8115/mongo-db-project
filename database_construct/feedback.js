// Function to add or append a comment to a song document in the music collection
function addOrAppendComment(trackId, commentText) {

    try {
        const conn = new Mongo('localhost:27017'),
            db     = conn.getDB('MusicDB'),
            music = db.getCollection('music');

        // Check if the collection contains a document with the given trackId
        const existingDocument = music.findOne({ _id: trackId });

        if (!existingDocument) {
            // If the document doesn't exist, insert a new document with the comment field
            music.insertOne({ _id: trackId, comments: [commentText] });
            console.log("New comment document inserted successfully.");
        } else {
            // If the document exists, check if it contains a comments field
            if (!existingDocument.comments) {
                // If comments field doesn't exist, create it and add the comment
                music.updateOne(
                    { _id: trackId },
                    { $set: { comments: [commentText] } }
                );
                console.log("New comment field added and comment inserted successfully.");
            } else {
                // If comments field exists, append the comment to the existing array
                music.updateOne(
                    { _id: trackId },
                    { $push: { comments: commentText } }
                );
                console.log("Comment appended to existing field successfully.");
            }
        }
    } catch (error) {
        console.error("Error adding or appending comment:", error);
    }
}

// Example usage:
const trackId = ObjectId('660ad1af738b1320f43ba151'); // Specify the track ID
const commentText = "This song is amazing!"; // Specify the comment text

addOrAppendComment(trackId, commentText);
