const KEY = "users";

export async function hashString(message) {
  const bytes = new TextEncoder().encode(message);
  const buffer = await window.crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  localStorage.setItem(KEY, JSON.stringify(users));
}

export function isAdult(birthdate) {
  const born = new Date(birthdate);
  if (Number.isNaN(born.getTime())) return false;
  const now = new Date();
  let age = now.getFullYear() - born.getFullYear();
  const monthDiff = now.getMonth() - born.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < born.getDate())) {
    age--;
  }
  return age >= 18;
}

export async function registerUser({
  email,
  username,
  password,
  dateOfBirth,
  tos,
  privacyPolicy,
}) {
  const users = readUsers();
  if (users.some((u) => u.username === username)) {
    return { ok: false, error: "Ta nazwa użytkownika jest już zajęta" };
  }
  if (users.some((u) => u.email?.toLowerCase() === email.toLowerCase())) {
    return {
      ok: false,
      error: "Użytkownik o tym adresie email już istnieje",
    };
  }
  users.push({
    email,
    username,
    password: await hashString(password),
    dateOfBirth,
    tos,
    privacyPolicy,
  });
  writeUsers(users);
  return { ok: true };
}

export async function verifyLogin(username, password) {
  const user = readUsers().find((u) => u.username === username);
  if (!user) return false;
  return (await hashString(password)) === user.password;
}

export async function resetPassword(username, newPassword) {
  const users = readUsers();
  const user = users.find((u) => u.username === username);
  if (!user) {
    return {
      ok: false,
      error: "Nie znaleziono użytkownika o tej nazwie. Popraw dane i spróbuj ponownie.",
    };
  }
  user.password = await hashString(newPassword);
  writeUsers(users);
  return { ok: true };
}