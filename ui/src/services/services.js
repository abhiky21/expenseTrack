import axios from "./axios";

export const getFeatures = async () => {
  const { data } = await axios.get("/services/list");
  return data?.result;
};
