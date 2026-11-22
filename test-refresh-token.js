import {
    generateRefreshToken,
    hashRefreshToken
} from './src/utils/refreshToken.js';

const refreshToken = generateRefreshToken();

const hashedToken = hashRefreshToken(refreshToken);

console.log('Refresh Token:', refreshToken);
console.log('Hashed Token:', hashedToken);
console.log('Token Length:', refreshToken.length);
console.log('Hash Length:', hashedToken.length);