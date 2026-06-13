import dotenv from "dotenv";

dotenv.config();

import app from "./app.js";
import config from "./config/env.js";
import connectDB from "./config/db.js";

await connectDB();

app.listen(config.port, () => {
    console.log(`server running on port ${config.port}`);
});