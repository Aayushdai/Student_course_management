import {createRefreshToken, findRefreshToken, revokeRefreshToken} from "../repository/refreshToken.repo.js";
import { generateRefreshToken, hashRefreshToken } from "../utils/refreshToken.js";


export const createToken = async (studentId) => {
    const refreshToken = generateRefreshToken();

    const tokenHash = hashRefreshToken(refreshToken);

    const expireAt = new Date(
        Date.now() + 7 * 24 * 60 * 60 * 1000 // 7 days in milliseconds
    );

    await createRefreshToken({
        id: studentId,
        token_hash: tokenHash,
        expires_at:expireAt
    });
    return refreshToken;
}

export const validateToken = async (refreshToken) => {
    const tokenHash = hashRefreshToken(refreshToken);

    const token = await findRefreshToken(tokenHash);
    if (!token) {
        throw new Error('Refresh token not found');
    }
    if (token.expires_at < new Date()) {
        throw new Error('Refresh token has expired');
    }
    if (token.revoked) {
        throw new Error('Refresh token has been revoked');
    }
    return token;
};

export const revokeToken = async (refreshToken) => {
   const storedtoken = await validateToken(refreshToken);

   await revokeRefreshToken(storedtoken.token_hash);

   return true;
};

