import express from "express";
import {
    domesticCarBooking, domesticCarBookingApproved, domesticCarBookingCancelled, domesticCarBookingList, domesticCarBookingMobileList
} from "../../controller/car/domesticCar.service.js";
import { authenticated, isAdmin } from "../../middleware/authenticatedMiddleware.js";

const router = express.Router();

router.get("/admin/domestic-car/booking/list", authenticated, isAdmin, domesticCarBookingList);
router.put("/admin/domestic-car/booking/approved/:id", authenticated, isAdmin, domesticCarBookingApproved);
router.put("/admin/domestic-car/booking/cancelled/:id", authenticated, isAdmin, domesticCarBookingCancelled);

router.get("/mobile/domestic-car/booking/list", authenticated, domesticCarBookingMobileList);
router.post("/mobile/domestic-car/booking/create", authenticated, domesticCarBooking);

export default router;
