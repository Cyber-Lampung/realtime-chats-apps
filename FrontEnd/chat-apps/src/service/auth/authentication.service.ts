export async function handlingRegisterService(
  email: string,
  username: string,
  password: string,
) {
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";
  const dataBody = {
    email: email,
    username: username,
    password: password,
  };

  const fetching = await fetch(`${apiUrl}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dataBody),
  });

  const data = await fetching.json();

  return data;
}

export async function handlingLoginService(email: string, password: string) {
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";
  const dataBody = {
    email: email,
    password: password,
  };

  const fetching = await fetch(`${apiUrl}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(dataBody),
  });

  const data = await fetching.json();

  return data;
}
