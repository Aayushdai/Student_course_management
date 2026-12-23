import {createToken, findToken, revokeToken} from "../services/refreshToken.services.js";

import { generateAccessToken } from "../utils/jwt.js";

export const create = async (req, res) => {
    try{
        const { studentId } = req.body;
        const refreshToken = await createToken(studentId);
        res.status(201).json({ refreshToken });
    } catch (error) {
        next(error);
    }

};

export const validate = async (req, res) => {
    try {
        const { refreshToken } = req.body;
        const storedToken = await findToken(refreshToken);
        if (!storedToken) {
            return res.status(401).json({ error: "Invalid refresh token" });
        }
        const accessToken = generateAccessToken({
            id: storedToken.student_id
        });
        console.log("Access Token generated:", accessToken);
        res.status(200).json({ accessToken });
    } catch (error) {
        next(error);
    }
};