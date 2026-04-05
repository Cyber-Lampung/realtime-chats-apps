import { ResultSetHeader, RowDataPacket } from "mysql2";
import db from "../../config/db.config";

export async function registerModel(
  userId: string,
  email: string,
  username: string,
  hashPassword: string,
) {
  const result = await db.execute<ResultSetHeader>(
    "insert into Users (userId, email, username, password, created) values (?, ?, ?, ?, NOW())",
    [userId, email, username, hashPassword],
  );

  if (result[0].affectedRows >= 1) {
    return true;
  } else {
    return false;
  }
}

export async function saveIdentificationNumberModel(
  IdentificationUserId: string,
  userId: string,
  randomNumber: number,
) {
  const result = await db.execute<ResultSetHeader>(
    "insert into IdentificationUser (numberId, userId, identificationNumber, created) values (?, ?, ?, NOW())",
    [IdentificationUserId, userId, randomNumber],
  );

  if (result[0].affectedRows >= 1) {
    return true;
  } else {
    return false;
  }
}

export async function saveRefreshTokenModel(
  userId: string,
  refreshToken: string,
) {
  const result = await db.execute<ResultSetHeader>(
    "insert into Sessions (userId, refreshToken) values (?, ?)",
    [userId, refreshToken],
  );

  if (result[0].affectedRows >= 1) {
    return true;
  } else {
    return false;
  }
}

export async function getDetailUserModel(
  email: string,
): Promise<RowDataPacket[]> {
  const result = await db.execute<RowDataPacket[]>(
    "select * from Users where email = ? ",
    [email],
  );

  if (result.length >= 1) {
    return result[0];
  } else {
    return [];
  }
}

export async function getMoreDataUserModel(
  userId: string,
): Promise<RowDataPacket[]> {
  const result = await db.execute<RowDataPacket[]>(
    "select * from IdentificationUser where userId = ?",
    [userId],
  );

  if (result.length >= 1) {
    return result[0];
  } else {
    return [];
  }
}

export async function getRefreshTokenModel(userId: string) {
  const result = await db.execute<RowDataPacket[]>(
    "select refreshToken from Sessions where userId = ?",
    [userId],
  );

  if (result.length >= 1) {
    return result[0];
  } else {
    return [];
  }
}

export async function getUserForProfileModel(
  userId: string,
): Promise<RowDataPacket[]> {
  const result = await db.execute<RowDataPacket[]>(
    "select userId, email, username, created from Users where userId = ?",
    [userId],
  );

  if (result.length >= 1) {
    return result[0];
  } else {
    return [];
  }
}
