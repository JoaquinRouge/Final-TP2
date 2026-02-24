import express from "express";
import dotenv from "dotenv";
import Router from "./routes/route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api", new Router().startRoutes());

app.use((req, res) => {
  res.status(404).json({
    code: 404,
    message: "not found"
  });
});

app.listen(PORT, () =>
  console.log("Servidor corriendo en puerto " + PORT)
);