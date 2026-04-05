import {
  type Request,
  type Response,
  type NextFunction,
  response,
} from "express";
import {
  getUserService,
  loginService,
  registerService,
} from "../services/auth.service";
import { AppError } from "../utils/AppError";
import { config } from "dotenv";
config();

export async function registerController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { email, username, password } = req.body;
    //   console.log(req.body);

    const responseService = await registerService(email, username, password);

    if (responseService.success) {
      if (
        typeof responseService.data === "object" &&
        "refreshToken" in responseService.data &&
        "accessToken" in responseService.data
      ) {
        res.cookie(
          "refreshToken",
          responseService.data.refreshToken as string,
          {
            httpOnly: true,
            secure: process.env.NODE_ENV === "dev" ? false : true,
            path: "/",
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
          },
        );

        res.cookie("accessToken", responseService.data.accessToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "dev" ? false : true,
          path: "/",
          sameSite: "lax",
          maxAge: 15 * 60 * 1000,
        });
      }
      return res.status(responseService.statusCode || 201).json({
        success: responseService.success,
        message: responseService.message,
      });
    }
  } catch (error: any) {
    return next(new AppError(400, error.message));
  }
}

export async function loginController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { email, password } = req.body;

    const responseService = await loginService(email, password);

    if (responseService.success) {
      if (
        typeof responseService.data === "object" &&
        "refreshToken" in responseService.data &&
        "accessToken" in responseService.data
      ) {
        res.cookie("refreshToken", responseService.data.refreshToken, {
          httpOnly: true,
          secure: false,
          sameSite: "strict",
          maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.cookie("accessToken", responseService.data.accessToken, {
          httpOnly: true,
          secure: false,
          sameSite: "strict",
          maxAge: 15 * 60 * 1000,
        });
      }

      return res.status(responseService.statusCode || 200).json({
        success: responseService.success,
        message: responseService.message,
      });
    } else {
      return res.status(responseService.statusCode || 404).json({
        success: responseService.success,
        message: responseService.message,
      });
    }
  } catch (error: any) {
    console.log(error);
    return next(new AppError(500, "error login, please check your input"));
  }
}

export async function validasiAccount(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const cookie = req.cookies.accessToken as string;

    const responseService = await getUserService(cookie);

    console.log(responseService);

    if (responseService.success) {
      return res.status(responseService.statusCode).json({
        success: responseService.success,
        message: responseService.message,
        data: responseService.data,
      });
    } else {
      return res.status(responseService.statusCode).json({
        success: responseService.success,
        message: responseService.message,
      });
    }
  } catch (error: any) {
    console.log(error);
    return next(new AppError(500, "invalid get user"));
  }
}
