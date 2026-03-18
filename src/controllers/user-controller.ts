import type { Request, Response, NextFunction } from 'express';
import type { User } from '../models/user.model.js';
//import { UserService } from '../services/user.service.ts';
import { type JwtPayload } from 'jsonwebtoken';

// const userService = new UserService();

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {username, password} = req.body;
    // SEND USERNAME AND PASSWORD TO SERVICE.REGISTER
    // const user: User; // dto for create
    res.status(201).json({data: 'New user created'});
  }
  catch (error) {
    next(error);
  }
}

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {username, password} = req.body;
    // SEND USERNAME AND PASSWORD TO SERVICE.login AND RETURN TOKEN
    // const token: JwtPayload; // dto for create
    res.status(201).json({accesToken: 'Here is your access token'});
  }
  catch (error) {
    next(error);
  }
}
