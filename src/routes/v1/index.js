
import express from "express";
import infoContModule from "../../controllers/index.js";
const router = express.Router();


router.get("/info", infoContModule.infoController);


export default router;