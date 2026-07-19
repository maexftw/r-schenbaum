import { Router, type IRouter } from "express";
import healthRouter from "./health";
import bewerbungRouter from "./bewerbung";

const router: IRouter = Router();

router.use(healthRouter);
router.use(bewerbungRouter);

export default router;
