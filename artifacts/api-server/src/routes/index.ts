import { Router, type IRouter } from "express";
import healthRouter from "./health";
import contactRouter from "./contact";
import mediaRouter from "./media";

const router: IRouter = Router();

router.use(healthRouter);
router.use(contactRouter);
router.use("/media", mediaRouter);

export default router;
