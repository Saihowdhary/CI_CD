import express from "express";
import { getData,postData,deleteData,updateData} from "../controllers/controller.js";

const router = express.Router();

router.get("/", getData);
router.post("/data",postData);
router.delete("/data/:name", deleteData);
router.put("/data/:id", updateData);

export default router;