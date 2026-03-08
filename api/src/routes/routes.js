import { Router } from "express";
import serviceRoute from "./service.route.js";
import loginRoute from "./auth.route.js";

const router = Router({ mergeParams: true });

router.use("/services", serviceRoute);

router.use("/auth", loginRoute);

export default router;
