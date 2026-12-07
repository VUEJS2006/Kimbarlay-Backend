import express from "express";
import {
    serviceCreate,
    serviceDelete,
    serviceList,
    serviceMobileList,
    serviceUpdate
} from "../../controller/car/overseaService.service.js";
import { authenticated, isAdmin } from "../../middleware/authenticatedMiddleware.js";

const router = express.Router();

router.get("/mobile/oversea-service/list", authenticated, serviceMobileList);

router.post("/admin/oversea-service/create", authenticated, isAdmin, serviceCreate);
router.get("/admin/oversea-service/list", authenticated, isAdmin, serviceList);
router.put("/admin/oversea-service/update/:id", authenticated, isAdmin, serviceUpdate);
router.delete("/admin/oversea-service/delete/:id", authenticated, isAdmin, serviceDelete);

export default router;