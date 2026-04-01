import { Router } from "express";
import serviceRoute from "./service.route.js";
import loginRoute from "./auth.route.js";
import expenseRoute from "./expense.route.js";
// import { authUserLogin } from "../middleware/auth.js";

const router = Router({ mergeParams: true });

router.use("/services", serviceRoute);

router.use("/auth", loginRoute);

router.use("/expense", expenseRoute);

export default router;
