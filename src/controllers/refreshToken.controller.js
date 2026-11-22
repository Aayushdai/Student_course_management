import {createToken, findToken, revokeToken} from "../services/refreshToken.services.js";

import { generateAccessToken } from "../utils/jwt.js";

export const refreshToken = async (req, res) => {

    try{
        const { refreshToken } = req.body;
        const storedToken = await validateToken(refreshToken);

        const accessToken = generateToken({
        id: storedToken.student_id
    });
    const newRefreshToken = await createToken(
        storedToken.student_id,
    )
    await revokeToken(refreshToken.id);

    res.status(200).json({
        accessToken,
        refreshToken: newRefreshToken.token
    });
    }catch (error) {
        next(error);
}
};