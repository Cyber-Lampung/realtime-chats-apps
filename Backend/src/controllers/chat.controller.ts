import {
  type Request,
  type Response,
  type NextFunction,
  response,
} from "express";
import {
  addKontakService,
  getKontakListService,
} from "../services/chat.service";

export async function kontakListController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const refreshToken = req.cookies.refreshToken;

  const responseService = await getKontakListService(refreshToken);

  if (typeof responseService !== "undefined") {
    if (responseService.success) {
      return res.status(responseService.statusCode || 200).json({
        response: responseService,
      });
    } else {
      return res.status(responseService.statusCode || 404).json({
        response: responseService,
      });
    }
  }
}

export async function addKontakController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const { username, numberPhone } = req.body;
  const refreshToken = req.cookies.refreshToken;

  const responseService = await addKontakService(
    username,
    numberPhone,
    refreshToken,
  );

  if (responseService.success) {
    return res
      .status(responseService.statusCode || 201)
      .json({ response: responseService });
  } else {
    return res.status(responseService.statusCode || 400).json({
      response: responseService,
    });
  }
}
