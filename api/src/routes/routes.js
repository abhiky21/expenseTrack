import { Router } from "express";
import serviceRoute from "./service.route.js";

const router = Router({ mergeParams: true });

router.use("/services", serviceRoute);

export default router;
