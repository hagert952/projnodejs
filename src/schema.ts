import {z}from 'zod';
// import { DocumentReferenceSchema } from './schema';
export const DocumentReferenceSchema=z.object({
resourceType:z.literal("DocumentReference"),
status:z.string(),
content:z.array(z.object({
url: z.string().optional()
}))
});
export type DocumentReference=z.infer<typeof DocumentReferenceSchema>;