import { Router } from "express";
import * as fhirService from "../../module/service/fhir.service";

const router =Router()
router.post('/DocumentReference',fhirService.fhir)
export default router;