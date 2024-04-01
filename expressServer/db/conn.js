import { MongoClient, ServerApiVersion } from "mongodb";

const client = new MongoClient('mongodb://localhost:27017');

try {
  // Connect the client to the server
  await client.connect();
  await client.db("Music").command({ ping: 1 });
  console.log('Connected successfully to server')
} catch(err) {
  console.error(err);
}

let db = client.db("MusicDB");

export default db;