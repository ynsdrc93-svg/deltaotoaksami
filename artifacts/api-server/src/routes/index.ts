import { Router, type IRouter } from "express";
import healthRouter from "./health";
import contactRouter from "./contact";
import mediaRouter from "./media";
import { siteContent, siteImages } from "./site-content";

const router: IRouter = Router();

router.use(healthRouter);
router.use(contactRouter);
router.use("/media", mediaRouter);
router.use("/site/content", siteContent);
router.use("/site/images", siteImages);

export default router;
