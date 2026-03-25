/* eslint-disable no-unused-vars */
import axios from "./axios";

export const getFeatures = async () => {
  const { data } = await axios.get("/services/list");
  return data?.result;
};

export const saveFeature = async (payload) => {
  const { message } = await axios.post("/services/save", { ...payload });
  return message;
};

export const userLogin = async (email, password) => {
  const { data } = await axios.post("/auth/login", {
    email,
    password,
  });
  console.log(data);
  return { result: data, success: true };
};

export const userSignup = async (name, email, password, cnf_password) => {
  try {
    const { data } = await axios.post("/auth/signup", {
      name,
      email,
      password,
      cnf_password,
    });
    return { result: data, success: true };
  } catch (err) {
    return {
      success: false,
      message: err?.message || "Registration failed",
    };
  }
};

export const transactionDetails = async (date, id) => {
  try {
    const { data } = await axios.post("/expense/list", { date, id });
    return { result: data.result, success: true };
  } catch (error) {
    return { result: null, success: false };
  }
};

export const expCatSave = async (name, id) => {
  try {
    const { data } = await axios.post("/expense/save", { name, id });
    return { result: data.result, success: true };
  } catch (error) {
    return { result: null, success: false };
  }
};

export const expCatDel = async (id) => {
  try {
    const { message } = await axios.post("/expense/del", { id });
    return { message, success: true };
  } catch (error) {
    return { message: error, success: false };
  }
};

// export const fileUpload = async () => {
//   try {
//     const { message } = await axios.post("/auth/upload");
//     return { message, success: true };
//   } catch (error) {
//     console.log(error);
//     return { message: error, success: false };
//   }
// };
