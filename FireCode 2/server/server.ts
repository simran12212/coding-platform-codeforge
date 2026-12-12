import "dotenv/config";
import express from "express";
import dns from "dns";
import router from "./routes/index";
import mongoose from "mongoose";
import { customCors } from "./middlewares/cors";

const MONGODB_URI =
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/firecode_db";
const DNS_SERVERS = process.env.DNS_SERVERS?.split(",")
    .map((server) => server.trim())
    .filter(Boolean);

const app: express.Application = express();
const port = Number(process.env.PORT) || 5001;

app.use(customCors);
app.use(express.json());
app.use("/api", router);
app.get("/", (_req, res) => {
    res.redirect(process.env.CLIENT_ORIGIN || "http://localhost:3000");
});

async function startServer(): Promise<void> {
    try {
        if (DNS_SERVERS?.length) {
            dns.setServers(DNS_SERVERS);
        }

        await mongoose.connect(MONGODB_URI);
        console.log("Connected to MongoDB:", MONGODB_URI.replace(/:\/\/.*@/, "://[credentials]@"));

        app.listen(port, () => {
            console.log(`server listening at port: ${port}`);
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.error("MongoDB connection failed:", message);
        console.error(
            "Check that MongoDB is running and server/.env contains a valid MONGODB_URI, e.g. mongodb://127.0.0.1:27017/firecode_db"
        );
        process.exit(1);
    }
}

startServer();
