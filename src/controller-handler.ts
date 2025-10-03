import { Application,json, NextFunction, Request, Response } from "express";
// import { Request } from './../node_modules/@types/express-serve-static-core/index.d';
import cors from 'cors';
import fhirRouter from './module/controller/fhircontroller';
import smart from './module/controller/smart';
// import {fhirRouter} as
import bodyParser from "body-parser";
export const controllerHandler=(app:Application)=>{
    // app.use(json());
    app.use(cors())
      app.use(bodyParser.json());
    // app.use((req,res,next)=>{})
    app.use('/fhir',fhirRouter,);
    app.use('/smart',smart,);
    
    app.get("/",(req:Request,res:Response,next:NextFunction)=>{

        res.status(200).json({message:"done"})

    })
    app.use((req:Request,res:Response,next:NextFunction)=>{
        res.status(404).json({message:"invalid url"})
    });
};