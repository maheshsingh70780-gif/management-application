const { MongoClient } = require("mongodb");

const uri =
  "mongodb+srv://maheshsingh70780_db_user:0000000@cluster0.1ree90m.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

async function run() {
  try {
    console.log("Connecting...");

    const client = new MongoClient(uri);

    await client.connect();

    console.log("MongoDB Connected Successfully!");

    await client.close();
  } catch (err) {
    console.error(err);
  }
}

run();