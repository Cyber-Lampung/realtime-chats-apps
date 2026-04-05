import { Connection, ResultSetHeader, RowDataPacket } from "mysql2/promise";

export async function getUserIdModel(conn: Connection, refreshToken: string) {
  const result = await conn.execute<RowDataPacket[]>(
    "select userId from Sessions where refreshToken = ?",
    [refreshToken],
  );

  if (result.length >= 1) {
    return result[0];
  } else {
    return [];
  }
}

export async function saveKontakModel(
  conn: Connection,
  userId: string,
  username: string,
  numberPhone: string,
) {
  const result = await conn.execute<ResultSetHeader>(
    "insert into Kontak (userId, username, identityNumber, created) values (?, ?, ?, NOW())",
    [userId, username, numberPhone],
  );

  if (result[0].affectedRows >= 1) {
    return true;
  } else {
    return false;
  }
}

export async function getKontakListModel(conn: Connection, userId: string) {
  const result = await conn.execute<RowDataPacket[]>(
    "select * from Kontak where userId = ?",
    [userId],
  );
  w;
  if (result.length >= 1) {
    return result[0];
  } else {
    return [];
  }
}
