import API from "./client";

export const register = async (email, username, password) => {
  const res = await API.post("/auth/register", {
    email,
    username,
    password,
  });

  return res.data.token;
};

export const login = async (email, password) => {
  const res = await API.post("/auth/login", {
    email,
    password,
  });

  return res.data.token;
};