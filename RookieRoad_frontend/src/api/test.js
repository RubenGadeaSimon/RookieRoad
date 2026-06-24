import API from "./client";

export const startTest = async (data) => {
  const res = await API.post("/tests/start", data);
  return res.data;
};

export const submitAnswer = async (testId, data) => {
  const res = await API.post(`/tests/${testId}/answer`, data);
  return res.data;
};