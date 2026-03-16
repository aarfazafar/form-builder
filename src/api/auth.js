const { authEndpoints } = require("./apis");
const { apiConnector } = require("./core");

const {
  SIGNUP_API,
  LOGIN_API
} = authEndpoints;

const auth = {
  Signup: async (data) => {
    let response = null;
    try {
      response = await apiConnector("POST", SIGNUP_API, data);
    } catch (error) {
      response = error;
      console.error("Signup error:", error);
    }
    return response;
  },

  Login: async (data) => {
    let response = null;
    try {
      response = await apiConnector("POST", LOGIN_API, data);
    } catch (error) {
      response = error;
      console.error("Login error:", error);
    }
    return response;
  }
}

export default auth;