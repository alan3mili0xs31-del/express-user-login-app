import jwt from 'jsonwebtoken';
import { type CreateUserDTO } from '../dtos/user.dtos.js';
import envConfig from '../config/config.js';

/*
interface TokenConfig {
  secret: string,
  expiresIn: string
};
*/
export class AccessTokenProvider {
  generateToken(payload: CreateUserDTO) {
    return new Promise<string>((resolve, reject) => {
      jwt.sign(payload, envConfig.secret, { expiresIn: 120, algorithm: 'HS256'}, (err, token) => {
        if (err !== null)
          reject(err);
        resolve(token as string);
      });
    })
  }
}
