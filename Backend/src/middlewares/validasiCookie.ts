import type { Request, Response, NextFunction } from "express";

export async function validasiCookie(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const cookie = req.cookies.accessToken;

  if (!cookie) {
    return res
      .status(401)
      .json({ success: true, message: "invalid your is not unauthorized" });
  }

  next();
}
