import express from "express";
import {
    contentCreate,
    contentDelete,
    contentList,
    contentMobileList,
    contentUpdate
} from "../../controller/car/overseaContent.service.js";
import { authenticated, isAdmin } from "../../middleware/authenticatedMiddleware.js";

const router = express.Router();

router.get("/mobile/oversea-content/list", authenticated, contentMobileList);

router.post("/admin/oversea-content/create", authenticated, isAdmin, contentCreate);
router.get("/admin/oversea-content/list", authenticated, isAdmin, contentList);
router.put("/admin/oversea-content/update/:id", authenticated, isAdmin, contentUpdate);
router.delete("/admin/oversea-content/delete/:id", authenticated, isAdmin, contentDelete);

export default router;
