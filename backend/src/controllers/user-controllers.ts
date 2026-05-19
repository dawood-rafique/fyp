import { NextFunction, Request, Response } from "express";
import User from "../models/User";
import { hash, compare } from "bcrypt";
import { COOKIE_NAME, createToken } from "../utils/token-manager";

const COOKIE_DAYS = 7;

const setAuthCookie = (res: Response, token: string) => {
  const expires = new Date();
  expires.setDate(expires.getDate() + COOKIE_DAYS);
  res.cookie(COOKIE_NAME, token, {
    path: "/",
    domain: "localhost",
    expires,
    httpOnly: true,
    signed: true,
    sameSite: "lax",
  });
};

const clearAuthCookie = (res: Response) => {
  res.clearCookie(COOKIE_NAME, {
    path: "/",
    domain: "localhost",
    httpOnly: true,
    signed: true,
    sameSite: "lax",
  });
};

export const getAllUsers = async (
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  try {
    const users = await User.find().select("-password");
    return res.status(200).json({ message: "OK", users });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "ERROR", cause: (error as Error).message });
  }
};

export const userSignup = async (
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already registered" });
    }
    const hashedPassword = await hash(password, 10);
    const user = new User({ name, email, password: hashedPassword });
    await user.save();

    clearAuthCookie(res);
    const token = createToken(user._id.toString(), user.email, `${COOKIE_DAYS}d`);
    setAuthCookie(res, token);

    return res
      .status(201)
      .json({ message: "OK", name: user.name, email: user.email });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "ERROR", cause: (error as Error).message });
  }
};

export const userLogin = async (
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "User not registered" });
    }
    const isPasswordCorrect = await compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(403).json({ message: "Incorrect password" });
    }

    clearAuthCookie(res);
    const token = createToken(user._id.toString(), user.email, `${COOKIE_DAYS}d`);
    setAuthCookie(res, token);

    return res
      .status(200)
      .json({ message: "OK", name: user.name, email: user.email });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "ERROR", cause: (error as Error).message });
  }
};

export const verifyUser = async (
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  try {
    const user = await User.findById(res.locals.jwtData.id);
    if (!user) {
      return res.status(401).json({ message: "User not registered or token malfunctioned" });
    }
    if (user._id.toString() !== res.locals.jwtData.id) {
      return res.status(401).json({ message: "Permissions didn't match" });
    }
    return res
      .status(200)
      .json({ message: "OK", name: user.name, email: user.email });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "ERROR", cause: (error as Error).message });
  }
};

export const userLogout = async (
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  try {
    const user = await User.findById(res.locals.jwtData.id);
    if (!user) {
      return res.status(401).json({ message: "User not registered or token malfunctioned" });
    }
    if (user._id.toString() !== res.locals.jwtData.id) {
      return res.status(401).json({ message: "Permissions didn't match" });
    }
    clearAuthCookie(res);
    return res
      .status(200)
      .json({ message: "OK", name: user.name, email: user.email });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "ERROR", cause: (error as Error).message });
  }
};
