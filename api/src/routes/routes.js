import { Router } from "express";
import serviceRoute from "./service.route.js";
import loginRoute from "./auth.route.js";
import expenseRoute from "./expense.route.js";

const router = Router({ mergeParams: true });

router.use("/services", serviceRoute);

router.use("/auth", loginRoute);

router.use("/list-tran", expenseRoute);

export default router;
