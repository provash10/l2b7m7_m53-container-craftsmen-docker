"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const axios_1 = __importDefault(require("axios"));
const mongoose_1 = __importDefault(require("mongoose"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
/* ------------------------------------------------------------
   Schema & Model
------------------------------------------------------------ */
const itemSchema = new mongoose_1.default.Schema({
    name: { type: String, required: true },
});
/* ------------------------------------------------------------
   Utility: Create DB Connection
------------------------------------------------------------ */
async function connectToDatabase(uri) {
    const connection = await mongoose_1.default.createConnection(uri).asPromise();
    return connection;
}
/* ------------------------------------------------------------
   DEMO 1: Container -> Internet
------------------------------------------------------------ */
app.get("/internet/:id", async (req, res) => {
    try {
        const { data } = await axios_1.default.get(`https://jsonplaceholder.typicode.com/posts/${req.params.id}`);
        res.json({
            demo: "Container -> Internet ✅",
            data,
        });
    }
    catch (error) {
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
