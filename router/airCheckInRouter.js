import express from "express";
import { authenticated, isAdmin } from "../middleware/authenticatedMiddleware.js";
import { createAirCheckIn, deleteCheckInRequest, getAllCheckIn, getEachCheckIn, processCheckInRequest } from "../controller/airCheckInController.js";


const airCheckInRouter = express.Router();

airCheckInRouter.get('/air_check_in/my' , authenticated , getEachCheckIn);

airCheckInRouter.get('/air_check_in/all' , authenticated , isAdmin , getAllCheckIn);

airCheckInRouter.post('/air_check_in/request', authenticated, createAirCheckIn );

airCheckInRouter.patch('/air_check_in/process', authenticated, isAdmin, processCheckInRequest);

airCheckInRouter.delete('/air_check_in/:id', authenticated, deleteCheckInRequest);

export default airCheckInRouter;