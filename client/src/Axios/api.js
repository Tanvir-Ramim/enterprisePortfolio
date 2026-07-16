import axios from "axios";
const Api = axios.create({
  baseURL: "http://localhost:8080/lunar/api/v1",
  // baseURL: "https://server-three-hazel-47.vercel.app/lunar/api/v1",
});

export default Api;
