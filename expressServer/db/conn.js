import { MongoClient, ServerApiVersion } from "mongodb";

const client = new MongoClient('mongodb://localhost:27017');

try {
  // Connect the client to the server
  await client.connect();
} catch(err) {
  console.error(err);
}

let db = client.db("MusicDB");

export default db;