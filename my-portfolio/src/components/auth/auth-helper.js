import { jwtDecode } from "jwt-decode";


const clearJWT = () => {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('username');
  }
}

const authenticate = (token, cb) => {
  if (typeof window !== "undefined") {
    sessionStorage.setItem('token', token);

    let payload = jwtDecode(token);
    sessionStorage.setItem('username', payload.username);
  }
  cb();
}

const getToken = () => {
  if (typeof window === "undefined") {
    return false;
  }
  return sessionStorage.getItem('token');
}

const isAuthenticated = () => {
  const token = getToken();
  if (!token) {
    return false;
  }
  try {
    const { exp } = jwtDecode(token);
    if (exp && exp * 1000 <= Date.now()) {
      clearJWT();
      return false;
    }
    return true;
  } catch {
    clearJWT();
    return false;
  }
}

const getUsername = () => {
  if (typeof window === "undefined") {
    return false;
  }
  return sessionStorage.getItem('username');
}

export { authenticate, getToken, isAuthenticated, getUsername, clearJWT }
