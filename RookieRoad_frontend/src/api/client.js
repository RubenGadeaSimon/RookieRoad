import axios from "axios";

const API = axios.create({
  baseURL: "http://192.168.0.11:8080", // IP del backend
  timeout: 10000,
});

export default API;