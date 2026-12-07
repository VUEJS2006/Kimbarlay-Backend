import { sectionCreate, sectionDelete, sectionList, sectionMobileList, sectionUpdate } from "../../controller/car/overseaCarSection.service.js"
import express from "express";

import { authenticated, isAdmin } from "../../middleware/authenticatedMiddleware.js";
const router = express.Router()

// User Site
router.get('/mobile/oversea-car/section/list', authenticated, sectionMobileList);

// Admin Site
router.post('/admin/oversea-car/section/create', authenticated, isAdmin, sectionCreate)
router.get('/admin/oversea-car/section/list', authenticated, isAdmin, sectionList);
router.put('/admin/oversea-car/section/update/:id', authenticated, isAdmin, sectionUpdate)
router.delete('/admin/oversea-car/section/delete/:id', authenticated, isAdmin, sectionDelete);
export default router;