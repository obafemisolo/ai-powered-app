import express, { type Request, type Response } from "express";
import "dotenv/config";

const app = express();

const PORT = 3000;

app.get("/", (req: Request, res: Response) => {
  return res.send("Is OK");
});

app.get("/api/hello", (req: Request, res: Response) => {
  return res.json({message: "Hello world"});
});

app.listen(PORT, () => console.log("Server listing on:", PORT));
