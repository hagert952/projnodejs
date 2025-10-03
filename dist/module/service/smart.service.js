"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.smart = void 0;
const smart = (req, res //,next:NextFunction
) => {
    const code = req.query.code || "mock-code";
    const token = "mock-token";
    res.status(200).json({ access_token: token, scope: "launch/patient patient/*.read user/*.write",
        patient: "123", code
    });
};
exports.smart = smart;
