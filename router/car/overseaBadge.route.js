import express from "express";
import {
    badgeCreate,
    badgeDelete,
    badgeList,
    badgeMobileList,
    badgeUpdate
} from "../../controller/car/overseaBadge.service.js";
import { authenticated, isAdmin } from "../../middleware/authenticatedMiddleware.js";

const router = express.Router();

router.get("/mobile/oversea-badge/list", authenticated, badgeMobileList);

router.post("/admin/oversea-badge/create", authenticated, isAdmin, badgeCreate);
router.get("/admin/oversea-badge/list", authenticated, isAdmin, badgeList);
router.put("/admin/oversea-badge/update/:id", authenticated, isAdmin, badgeUpdate);
router.delete("/admin/oversea-badge/delete/:id", authenticated, isAdmin, badgeDelete);

export default router;
