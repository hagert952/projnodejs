import { NextFunction, Request, Response } from "express";

export const smart=(req:Request,res:Response//,next:NextFunction

)=>{
    const code =req.query.code||"mock-code";
    const token="mock-token";
    res.status(200).json({access_token:token,scope:"launch/patient patient/*.read user/*.write",
patient:"123",code

    },)
} 