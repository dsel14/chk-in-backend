import express from "express";
import cors from "cors";

const app = express();

// middlwares
app.use(cors());
app.use(express.json()); // this allows req to have body in requests

app.get("/health", function (req, res) {
  res.send("OK");
});

export default app;
