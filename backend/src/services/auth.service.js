import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { ROLES, USER_STATUS } from "../constants/roles.js";
import { env } from "../config/env.js";
import { ApiError } from "../utils/ApiError.js";

function createToken(user) {
  return jwt.sign(
    { sub: user.id, role: user.role },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );
}

export async function registerUser(input) {
  const existing = await User.findOne({
    $or: [{ email: input.email }, { collegeId: input.collegeId }],
  });

  if (existing) {
    throw new ApiError(409, "Email or college ID is already registered");
  }

  const passwordHash = await User.hashPassword(input.password);
  const user = await User.create({
    name: input.name,
    email: input.email,
    collegeId: input.collegeId,
    passwordHash,
    department: input.department,
    year: input.year,
    section: input.section,
    role: ROLES.STUDENT,
    status: USER_STATUS.PENDING,
  });

  return {
    token: createToken(user),
    user: user.toJSON(),
  };
}
