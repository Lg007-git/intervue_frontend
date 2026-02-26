import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:5000",
});

export const fetchActivePoll = () => api.get("/poll/active");
export const createPoll = (data: any) => api.post("/poll", data);