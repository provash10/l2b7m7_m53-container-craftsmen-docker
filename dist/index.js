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
   DEMO 2: Container -> Host Machine MongoDB
------------------------------------------------------------ */
app.get("/host-db", async (req, res) => {
    const uri = process.env.MONGO_ATLAS_URI;
    if (!uri) {
        res.status(500).json({ error: "MONGO_ATLAS_URI is not set" });
        return;
    }
    let connection = null;
    try {
        connection = await connectToDatabase(uri);
        const Item = connection.model("Item", itemSchema);
        const created = await Item.create({
            name: `Item from Docker at ${new Date().toISOString()}`,
        });
        const items = await Item.find();
        res.json({
            demo: "Container -> Host DB ✅",
            created,
            totalItems: items.length,
            items,
        });
    }
    catch (error) {
        res.status(500).json({
            error: "Failed to connect to Host DB",
            details: error instanceof Error ? error.message : String(error),
        });
    }
    finally {
        if (connection) {
            await connection.close();
        }
    }
});
app.listen(3000, () => {
    console.log("🚀 Server running at http://localhost:3000");
});
