import Cookies from "js-cookie";

export function setAuthSession(user) {
  sessionStorage.setItem("isLoggedIn", "true");
  sessionStorage.setItem("userId", String(user.id));
  sessionStorage.setItem("email", user.email);

  Cookies.set("isLoggedIn", "true", { expires: 1, sameSite: "Lax" });
  Cookies.set("userId", String(user.id), { expires: 1, sameSite: "Lax" });
  Cookies.set("email", user.email, { expires: 1, sameSite: "Lax" });
}

export function clearAuthSession() {
  sessionStorage.removeItem("isLoggedIn");
  sessionStorage.removeItem("userId");
  sessionStorage.removeItem("email");

  Cookies.remove("isLoggedIn");
  Cookies.remove("userId");
  Cookies.remove("email");
}

export function isAuthenticated() {
  return (
    sessionStorage.getItem("isLoggedIn") === "true" ||
    Cookies.get("isLoggedIn") === "true"
  );
}
