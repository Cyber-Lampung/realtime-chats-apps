import db from "../config/db.config";
import {
  getKontakListModel,
  getUserIdModel,
  saveKontakModel,
} from "../models/repo/chat.repo";
import { APIResponse } from "../types/typesResponse";

export async function getKontakListService(
  refreshToken: string,
): Promise<APIResponse | undefined> {
  const conn = await db.getConnection();

  try {
    const getUserId = await getUserIdModel(conn, refreshToken);

    const userId = getUserId[0]?.userId;

    const kontakList = await getKontakListModel(conn, userId);

    if (kontakList.length >= 1) {
      return {
        statusCode: 200,
        success: true,
        message: "berhasil get list kontak",
        data: kontakList,
      };
    } else {
      return {
        statusCode: 404,
        success: false,
        message: "silahkan tambahkan teman",
      };
    }
  } catch (err: any) {
    console.log(err);
    conn.rollback();
  }
}

export async function addKontakService(
  username: string,
  numberPhone: string,
  refreshToken: string,
): Promise<APIResponse> {
  const conn = await db.getConnection();

  try {
    conn.beginTransaction();
    const getUserId = await getUserIdModel(conn, refreshToken);

    const user = {
      userId: getUserId[0].userId,
    };

    const saveKontak = await saveKontakModel(
      conn,
      user.userId,
      username,
      numberPhone,
    );

    conn.commit();

    if (saveKontak) {
      return {
        statusCode: 201,
        success: true,
        message: "berhasil menambahkan user ke kontak anda",
      };
    } else {
      return {
        statusCode: 400,
        success: false,
        message: "invalid silahkan check kembali",
      };
    }
  } catch (err: any) {
    console.log(err);
    conn.rollback();
  } finally {
    conn.release();
  }

  return { statusCode: 201, success: true, message: "" };
}
