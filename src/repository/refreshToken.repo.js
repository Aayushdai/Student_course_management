import RefreshToken from "../models/RefreshToken.js";

export const createRefreshToken = async (tokenData) => {
    return await RefreshToken.create(tokenData);
};

export const findRefreshToken = async (tokenHash) => {
    return await RefreshToken.findOne({
        where: {
            token_hash: tokenHash
        }
    });
};

export const revokeRefreshToken = async (tokenHash) => {
    return await RefreshToken.update(
        {
            revoked_at: new Date()
        },
        {
            where: {
                token_hash: tokenHash,
                revoked_at: null
            }
        }
    );
};
