const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://192.168.1.10:3001/api";

export const authEndpoints = {
  SIGNUP_API: BASE_URL + "/v1/auth/sign-up",
  LOGIN_API: BASE_URL + "/v1/auth/login",
}