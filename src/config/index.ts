import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

export default {
    logDir: process.env.LOG_DIR || "./logs",
    isDev: process.env.NODE_ENV !== "production",
}