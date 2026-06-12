const { MongoClient } = require("mongodb");

const uri =
  "mongodb+srv://maheshsingh70780_db_user:0000000@cluster0.1ree90m.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

async function run() {
  try {
    console.log("Connecting to MongoDB...");

    const client = new MongoClient(uri);

    await client.connect();

    console.log("✅ MongoDB Connected Successfully!");

    const db = client.db("managementapp");

    const result = await db.collection("test").insertOne({
      message: "Connection Test",
      createdAt: new Date()
    });

    console.log("✅ Test document inserted:", result.insertedId);

    await client.close();

    console.log("✅ Connection Closed");
  } catch (err) {
    console.error("❌ Error:", err);
  }
}

run();