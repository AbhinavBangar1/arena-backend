import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { userRepository } from "./user.repository";
import { RegisterInput, LoginInput, AuthResponse, SafeUser } from "./user.types";
import { ConflictError, NotFoundError, UnauthorizedError } from "../../utils/error";

const SALT_ROUNDS = 12;

const generateToken = (userId: string, email: string): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is not configured");

  return jwt.sign({ userId, email }, secret, {
    expiresIn: process.env.JWT_EXPIRES_IN ?? "7d",
  } as jwt.SignOptions);
};

export const userService = {
  async register(input: RegisterInput): Promise<AuthResponse> {
    const existingUser = await userRepository.findByEmail(input.email);
    if (existingUser) {
      throw new ConflictError("email already exists");
    }

    const hashedPassword = await bcrypt.hash(input.password, SALT_ROUNDS);

    const user = await userRepository.create({
      ...input,
      password: hashedPassword,
    });

    const token = generateToken(user.id, user.email);

    return { token, user };
  },

  async login(input: LoginInput): Promise<AuthResponse> {
    const user = await userRepository.findByEmail(input.email);
    if (!user) {
      throw new UnauthorizedError("Invalid email or password");
    }

    const isPasswordValid = await bcrypt.compare(input.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedError("Invalid email or password");
    }

    const token = generateToken(user.id, user.email);

    const { password: _password, ...safeUser } = user;

    return { token, user: safeUser };
  },

  async getProfile(userId: string): Promise<SafeUser> {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new NotFoundError("User not found");
    }
    return user;
  },
};
