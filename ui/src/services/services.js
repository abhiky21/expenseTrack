import axios from "./axios";

export const getFeatures = async () => {
  const { data } = await axios.get("/services/list");
  return data?.result;
};

export const saveFeature = async (id, status) => {
  const { message } = await axios.post("/services/save", { id, status });
  console.log("message", message);
  return message;
};
