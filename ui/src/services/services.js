import axios from "./axios";

export const getFeatures = async () => {
  const { data } = await axios.get("/services/list");
  return data?.result;
};

export const saveFeature = async (id, status) => {
  const { message } = await axios.post("/services/save", { id, status });
  return message;
};

export const userLogin = async (email, password) => {
  console.log(email, password);
  const { data } = await axios.post("/auth/login", {
    email,
    password,
  });
  console.log("result", data);
  return { result: data, success: true };
};
