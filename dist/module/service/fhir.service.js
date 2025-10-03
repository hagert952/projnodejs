"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fhir = void 0;
// import DocumentReferenceSchema from '../../schema.js';
const schema_1 = require("./../../schema");
const firestore_1 = require("../../common/firestore");
const fhir = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const validation = schema_1.DocumentReferenceSchema.safeParse(req.body);
        if (!validation.success) {
            return res.status(400).json({ error: validation.error.errors });
        }
        const tenantId = "demoTenant";
        const CreatedBy = "demoUser";
        const resource = validation.data;
        const { id, lastUpdated } = yield (0, firestore_1.saveDocumentReference)(tenantId, CreatedBy, resource);
        yield (0, firestore_1.saveAuditEvent)("create", id, CreatedBy);
        return res.status(201).json({ id, meta: { lastUpdated } });
    }
    catch (error) {
        res.status(500).json({ error: error === null || error === void 0 ? void 0 : error.message });
    }
});
exports.fhir = fhir;
