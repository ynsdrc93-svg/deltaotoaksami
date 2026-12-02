import { Router, type IRouter } from "express";
import newsArchive from "./news-archive";
import healthRouter from "./health";
import contactRouter from "./contact";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/news/archive", newsArchive);
router.use(contactRouter);

export default router;
