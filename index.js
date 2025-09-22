const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = 3000;
const MONGO_URL = "mongodb://mongo:27017";

app.get("/", async (req, res) => {
  try {
    const client = await MongoClient.connect(MONGO_URL);
    const db = client.db("testdb");
    const collection = db.collection("messages");

    await collection.insertOne({ text: "Hello Shriram from Node + Mongo!" });
    const messages = await collection.find().toArray();

    res.json(messages);
    client.close();
  } catch (err) {
    res.status(500).send(err.toString());
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

