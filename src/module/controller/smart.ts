import { Router } from "express";
import * as smartservice from "../../module/service/smart.service";

const router=Router();
router.get("/launch",smartservice.smart)
export default router;


