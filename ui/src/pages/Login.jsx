/* eslint-disable no-unused-vars */
import { useState } from "react";
import { userLogin, userSignup } from "../services/services";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/auth.store";
import loginBg from "../assets/login-bg.png";
import loginLogo from "../assets/loginLogo.png";
import NewUser from "../components/login/NewUser";
import ExistingUser from "../components/login/ExistingUser";
import { App } from "antd";

export default function Login() {
  const { setToken, setUser } = useAuthStore((state) => state);
  const [loading, setLoading] = useState(false);
  const [newUser, setNewUser] = useState(false);
  const { message } = App.useApp();
  let navigate = useNavigate();

  const login = async (value) => {
    try {
      setLoading(true);
      const { success, result } = await userLogin(value.email, value.password);
      if (success) {
        navigate("/home");
        setUser(result.result);
        setToken(result.token);
        console.log(result);
      } else {
        message.error(result?.message || "Login failed");
      }
    } catch (error) {
      console.error(error);
      message.error(error.message || "An error occurred during login");
    } finally {
      setLoading(false);
    }
  };

  const register = async (values) => {
    setLoading(true);

    try {
      const { success, result } = await userSignup(
        values.name,
        values.email,
        values.password,
        values.cnf_password
      );

      if (success) {
        navigate("/home");
        setUser(result.result);
        setToken(result.token);
        console.log(result);
      } else {
        message.error(result?.message || "Registration failed");
      }
    } catch (e) {
      console.error(e);
      message.error(e.message || "An error occurred during registration");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="h-screen w-screen bg-no-repeat"
      style={{ backgroundImage: `url(${loginBg})` }}
    >
      <div className="w-full h-full flex items-center justify-end pr-30">
        <div className="w-120 h-fit bg-white rounded-2xl flex flex-col items-center p-10 gap-8">
          <div className="flex flex-col items-center gap-2">
            <img className="size-20" src={loginLogo} alt="Logo" />
            <span className="text-3xl font-medium">
              Personal Expense Tracker
            </span>
            <span className="text-xl">
              {newUser ? "Register Yourself" : "Welcome Back"}
            </span>
          </div>
          <div className="w-full h-fit">
            {newUser ? (
              <NewUser onFinish={register} loading={loading} />
            ) : (
              <ExistingUser onFinish={login} loading={loading} />
            )}
          </div>
          <div className="">
            {newUser ? (
              <div>
                <span>Already registerd? </span>
                <span
                  className="text-blue-600 underline cursor-pointer"
                  onClick={() => setNewUser(false)}
                >
                  Sign in
                </span>
              </div>
            ) : (
              <div>
                <span>New user? </span>
                <span
                  className="text-blue-600 underline cursor-pointer"
                  onClick={() => setNewUser(true)}
                >
                  Register here
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
