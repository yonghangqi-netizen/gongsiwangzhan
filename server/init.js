import { initializeDatabase } from "./db/database.js";

await initializeDatabase();

console.log("Database initialized successfully.");
