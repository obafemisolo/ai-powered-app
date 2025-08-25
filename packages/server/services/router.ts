import type { Express } from "express";
import chatRouter from "../router/chat.router";
import user from "../router/user.router";

export function router(app: Express) {
   app.use(chatRouter);
   app.use("/api", user);
}
