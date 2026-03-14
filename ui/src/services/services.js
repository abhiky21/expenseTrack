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
  const { data } = await axios.post("/auth/login", {
    email,
    password,
  });
  return { result: data, success: true };
};

export const transactionDetails = async (date) => {
  try {
    const { data } = await axios.post("/list-tran/date", { date });
    console.log(data);
    return { result: data.result, success: true };
  } catch (error) {
    console.log(error);
    return { result: null, success: false };
  }
};
