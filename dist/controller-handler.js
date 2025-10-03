"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.controllerHandler = void 0;
// import { Request } from './../node_modules/@types/express-serve-static-core/index.d';
const cors_1 = __importDefault(require("cors"));
const fhircontroller_1 = __importDefault(require("./module/controller/fhircontroller"));
const smart_1 = __importDefault(require("./module/controller/smart"));
// import {fhirRouter} as
const body_parser_1 = __importDefault(require("body-parser"));
const controllerHandler = (app) => {
    // app.use(json());
    app.use((0, cors_1.default)());
    app.use(body_parser_1.default.json());
    // app.use((req,res,next)=>{})
    app.use('/fhir', fhircontroller_1.default);
    app.use('/smart', smart_1.default);
    app.get("/", (req, res, next) => {
        res.status(200).json({ message: "done" });
    });
    app.use((req, res, next) => {
        res.status(404).json({ message: "invalid url" });
    });
};
exports.controllerHandler = controllerHandler;
