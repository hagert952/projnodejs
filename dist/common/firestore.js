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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = void 0;
exports.saveDocumentReference = saveDocumentReference;
exports.saveAuditEvent = saveAuditEvent;
exports.buildAuditEvent = buildAuditEvent;
const firebase_admin_1 = __importDefault(require("firebase-admin"));
const firestore_json_1 = __importDefault(require("../common/firestore.json"));
if (!firebase_admin_1.default.apps.length) {
    firebase_admin_1.default.initializeApp({
        credential: firebase_admin_1.default.credential.cert(firestore_json_1.default)
    });
}
exports.db = firebase_admin_1.default.firestore();
function saveDocumentReference(tenantId, createdBy, resource) {
    return __awaiter(this, void 0, void 0, function* () {
        const docref = exports.db.collection("documentReferences").doc();
        const id = docref.id;
        const now = new Date().toISOString();
        yield docref.set({
            tenantId,
            createdBy, resource, createdAt: now
        });
        return { id, lastUpdated: now };
    });
}
function saveAuditEvent(action, targetId, userId) {
    return __awaiter(this, void 0, void 0, function* () {
        yield exports.db.collection("auditEvents").add({ action,
            targetId, userId,
            timestamp: new Date().toISOString()
        });
    });
}
function buildAuditEvent(action, targetId, userId) {
    return {
        resourceType: "AuditEvent",
        action,
        recorded: new Date().toISOString(),
        agent: [{ who: { refrence: `User/${userId}` } }],
        entity: [{ what: { refrence: `DocumentRefrence/${targetId}` } }]
    };
}
