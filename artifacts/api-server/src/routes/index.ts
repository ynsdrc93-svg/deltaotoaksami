import { Router, type IRouter } from "express";
import newsArchive from "./news-archive";
import healthRouter from "./health";
import contactRouter from "./contact";
import mediaRouter from "./media";
import { siteContent, siteImages, sitePortraits } from "./site-content";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/news/archive", newsArchive);
router.use(contactRouter);
router.use("/media", mediaRouter);
router.use("/site/content", siteContent);
router.use("/site/images", siteImages);

router.use("/site/portraits", sitePortraits);

export default router;
