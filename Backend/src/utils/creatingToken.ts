import jwt from "jsonwebtoken";
import { config } from "dotenv";
config();

export async function creatingAccessToken(
  userId: string,
  username: string,
): Promise<string> {
  const payload = {
    userId: userId,
    username: username,
  };

  const SECRET_KEY = process.env.SECRET_KEY as string;

  const accessToken = await jwt.sign(payload, SECRET_KEY, {
    algorithm: "HS256",
    expiresIn: "15 M",
  });

  return accessToken;
}

export async function decodeJwtUtils(token: string): Promise<object> {
  return await jwt.verify(token, process.env.SECRET_KEY);
}
