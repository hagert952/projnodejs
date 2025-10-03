"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentReferenceSchema = void 0;
const zod_1 = require("zod");
// import { DocumentReferenceSchema } from './schema';
exports.DocumentReferenceSchema = zod_1.z.object({
    resourceType: zod_1.z.literal("DocumentReference"),
    status: zod_1.z.string(),
    content: zod_1.z.array(zod_1.z.object({
        url: zod_1.z.string().optional()
    }))
});
