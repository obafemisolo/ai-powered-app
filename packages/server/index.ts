import express from "express";
import "dotenv/config";
import { router } from "./services/router";

const app = express();
app.use(express.json());
router(app);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log("Server listing on:", PORT));
