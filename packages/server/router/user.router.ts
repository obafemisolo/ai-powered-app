import { Router, type Request, type Response } from "express";

const router = Router();

router.get("/user", (req: Request, res: Response) => {
   console.log("getting user");
   res.send("Solomon");
});

export default router;
