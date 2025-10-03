import { NextFunction, Request, Response } from "express";
// import DocumentReferenceSchema from '../../schema.js';
import { DocumentReferenceSchema } from './../../schema';
import {saveDocumentReference,saveAuditEvent} from '../../common/firestore'
export const fhir=async (req:Request,res:Response,)=>{
try {
   const validation=DocumentReferenceSchema.safeParse(req.body); 
   if(!validation.success){
      return res.status(400).json({error:validation.error.errors})
   }
   const tenantId="demoTenant";
   const CreatedBy="demoUser";
   const resource=validation.data;
   const {id,lastUpdated}=await saveDocumentReference(tenantId,CreatedBy,resource);
await saveAuditEvent("create",id,CreatedBy);


return res.status(201).json({id,meta:{lastUpdated}})





} catch (error:any) {
    res.status(500).json({error:error?.message})
}
}       
