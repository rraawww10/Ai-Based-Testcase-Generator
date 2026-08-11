import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";

const signToken = (user) =>
  jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d"
  });

const serializeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  createdAt: user.createdAt
});

export const signup = async (payload) => {
  const existing = await User.findOne({ email: payload.email });
  if (existing) throw new ApiError(409, "Email is already registered");

  const user = await User.create(payload);
  return { token: signToken(user), user: serializeUser(user) };
};

export const login = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, "Invalid email or password");
  }
  return { token: signToken(user), user: serializeUser(user) };
};
