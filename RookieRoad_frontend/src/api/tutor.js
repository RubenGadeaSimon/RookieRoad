import API from "./client";

export const getExplanation = async (data) => {
  const res = await API.post("/explanations", data);
  return res.data;
};