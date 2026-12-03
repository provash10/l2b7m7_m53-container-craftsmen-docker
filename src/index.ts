import express from "express";
import axios from "axios";
import mongoose, { Connection } from "mongoose";

const app = express();
app.use(express.json());

/* ------------------------------------------------------------
   Schema & Model
------------------------------------------------------------ */
const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
});

/* ------------------------------------------------------------
   Utility: Create DB Connection
------------------------------------------------------------ */
async function connectToDatabase(uri: string): Promise<Connection> {
  const connection = await mongoose.createConnection(uri).asPromise();
  return connection;
}

/* ------------------------------------------------------------
   DEMO 1: Container -> Internet
------------------------------------------------------------ */
app.get("/internet/:id", async (req, res) => {
  try {
    const { data } = await axios.get(
      `https://jsonplaceholder.typicode.com/posts/${req.params.id}`
    );

    res.json({
      demo: "Container -> Internet ✅",
      data,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to call external API" });
  }
});

/* ------------------------------------------------------------
   Note: Screenshot 4 (lines 38-105) was not provided.
   Share screenshot 4 if you want the remaining Demo routes added here.
------------------------------------------------------------ */
void itemSchema;
void connectToDatabase;

app.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});
