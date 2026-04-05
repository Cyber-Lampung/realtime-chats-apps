import { AppError } from "../utils/AppError";
import { APIResponse } from "../types/typesResponse";
import { creatingUUID } from "../utils/creatingUuid";
import { creatingAccessToken, decodeJwtUtils } from "../utils/creatingToken";
import {
  getDetailUserModel,
  getMoreDataUserModel,
  getRefreshTokenModel,
  getUserForProfileModel,
  registerModel,
  saveIdentificationNumberModel,
  saveRefreshTokenModel,
} from "../models/repo/auth.repo";
import { comparePassword, passwordHashing } from "../utils/hashPassword";

export async function registerService(
  email: string,
  username: string,
  password: string,
): Promise<APIResponse> {
  if (!email || !username || !password) {
    throw new AppError(400, "error value is not found");
  }

  // creating editifikasi account / pengganti number phone
  const randomNumber = Math.floor(Math.random() * 500000 * 50000);

  const userId = await creatingUUID();
  const IdentificationUserId = await creatingUUID();
  const hashPassword = await passwordHashing(password);
  const refreshToken = await creatingUUID();
  const accessToken = await creatingAccessToken(userId, username);

  // promise register
  try {
    const saveUser = await registerModel(userId, email, username, hashPassword);
    const saveNumber = await saveIdentificationNumberModel(
      IdentificationUserId,
      userId,
      randomNumber,
    );
    const saveSessions = await saveRefreshTokenModel(userId, refreshToken);

    if (saveUser && saveNumber && saveSessions) {
      return {
        statusCode: 201,
        success: true,
        message: "berhasil creating account",
        data: { refreshToken: refreshToken, accessToken: accessToken },
      };
    } else {
      return {
        statusCode: 400,
        success: false,
        message: "invalid crating account",
      };
    }
  } catch (error: any) {
    console.log(error);
    throw new AppError(400, "Database Error");
  }
}

export async function loginService(
  email: string,
  password: string,
): Promise<APIResponse> {
  const getDetailUser = await getDetailUserModel(email);

  if (getDetailUser.length < 1) {
    return {
      statusCode: 400,
      success: false,
      message: "invalid user is not found",
    };
  }

  const validasiPassword = await comparePassword(
    password,
    getDetailUser[0].password,
  );

  const userId = getDetailUser[0].userId;

  const checkRefreshToken = [];

  const getRefreshToken = await getRefreshTokenModel(userId);
  console.log(getRefreshToken[0].refreshToken);

  if (getRefreshToken.length >= 1) {
    checkRefreshToken.push(getRefreshToken[0].refreshToken);
  } else {
    const refreshToken = await creatingUUID();
    checkRefreshToken.push(refreshToken);
  }

  const accessToken = await creatingAccessToken(
    userId,
    getDetailUser[0].username,
  );

  const getMoreDataUser = await getMoreDataUserModel(userId);

  if (validasiPassword && getMoreDataUser.length >= 1) {
    return {
      statusCode: 200,
      success: true,
      message: "berhasil login ke account",
      data: { refreshToken: checkRefreshToken[0], accessToken: accessToken },
    };
  } else {
    return {
      statusCode: 404,
      success: false,
      message: "gagal login ke account",
    };
  }
}

export async function getUserService(cookie: string): Promise<APIResponse> {
  const decodeJwt = await decodeJwtUtils(cookie);

  const user = {
    userId: decodeJwt?.userId,
  };

  const getUser = await getUserForProfileModel(user.userId);

  if (getUser.length >= 1) {
    return {
      statusCode: 200,
      success: true,
      message: "berhasil get profile",
      data: { getUser },
    };
  } else {
    return {
      statusCode: 404,
      success: false,
      message: "invalid user is not found",
    };
  }
}
