import bcrypt from "bcrypt";

export async function passwordHashing(password: string) {
  const hashPassword = await bcrypt.hash(password, 10);
  return hashPassword;
}

export async function comparePassword(
  password: string,
  passwordHashing: string,
) {
  const comparePassword = await bcrypt.compare(password, passwordHashing);

  return comparePassword;
}
