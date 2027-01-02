import express from "express";
import { main } from "./server.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON requests
app.use(express.json());

// Basic GET route
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Basic GET route
app.get("/chat", async (req, res) => {
  await main();
  res.send("Hello World!");
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
