import express from "express";
import {
    packageCreate,
    packageDelete,
    packageList,
    packageMobileList,
    packageUpdate
} from "../../controller/car/overseaCarPackage.service.js";
import { authenticated, isAdmin } from "../../middleware/authenticatedMiddleware.js";

const router = express.Router();

router.get("/mobile/oversea-car/package/list", authenticated, packageMobileList);

router.post("/admin/oversea-car/package/create", authenticated, isAdmin, packageCreate);
router.get("/admin/oversea-car/package/list", authenticated, isAdmin, packageList);
router.put("/admin/oversea-car/package/update/:id", authenticated, isAdmin, packageUpdate);
router.delete("/admin/oversea-car/package/delete/:id", authenticated, isAdmin, packageDelete);

export default router;
