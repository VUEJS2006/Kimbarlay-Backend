import { sectionCreate, sectionList, sectionUpdate, sectionDelete, sectionMobileList } from "../../controller/car/overseaServiceSection.service.js"
import express from "express";

import { authenticated, isAdmin } from "../../middleware/authenticatedMiddleware.js";
const router = express.Router()

// User Site
router.get('/mobile/oversea-service/section/list', authenticated, sectionMobileList);

// Admin Site
router.post('/admin/oversea-service/section/create', authenticated, isAdmin, sectionCreate)
router.get('/admin/oversea-service/section/list', authenticated, isAdmin, sectionList);
router.put('/admin/oversea-service/section/update/:id', authenticated, isAdmin, sectionUpdate)
router.delete('/admin/oversea-service/section/delete/:id', authenticated, isAdmin, sectionDelete);
export default router;