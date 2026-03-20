/* eslint-disable no-unreachable */
/* eslint-disable no-unused-vars */
import { Button, Checkbox, Form, Input, Spin } from "antd";
import { useState } from "react";
import { userLogin } from "../services/services";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/auth.store";
import LoginBgImg from "../assets/login-bg.svg";
import LoginLogo from "../assets/loginLogo.png";

export default function Login() {
  const { setToken, setUser } = useAuthStore((state) => state);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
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
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen bg-white">
      <div className="h-full grid grid-cols-1 md:grid-cols-2">
        <div className="login-gradient-bg h-full hidden md:block">
          <div
            className="h-full bg-no-repeat bg-bottom bg-[length:70%] 2xl:bg-[length:76%]"
            style={{ backgroundImage: `url(${LoginBgImg})` }}
          >
            <div className="text-[var(--primary)] flex flex-col pt-[24px] pr-[24px] pl-[24px] xl:pt-[40px] xl:pr-[40px] xl:pl-[40px] gap-2 xl:gap-4">
              <div className="font-semibold text-[24px] leading-[28px] 2xl:text-[34px] 2xl:leading-[38px] text-center">
                Title
              </div>
              <div className="font-semibold text-[20px] leading-[24px] 2xl:text-[26px] 2xl:leading-[30px] text-center">
                Subtitle
              </div>
            </div>
          </div>
        </div>

        <div className="h-full">
          <div className="h-full flex flex-col justify-between gap-4 mx-auto w-[80%] 2xl:w-[70%]">
            <div className="flex justify-center pt-10">
              {/* <img src={logoUrl} alt="Logo" className="max-w-[200px]" /> */}
            </div>

            <div>
              <div className="text-center mb-5 mt-[-100px]!">
                <div className="flex">
                  <img className="w-20 h-20" src={LoginLogo} alt="" />
                  <div className="text-[30px] xl:text-[40px] leading-none font-medium1 mb-4">
                    Personal Expense Tracker
                  </div>
                </div>
                <div className="text-[24px] text-primary font-semibold">
                  Secure Login
                </div>
              </div>

              <Form
                name="login"
                layout="vertical"
                onFinish={login}
                autoComplete="off"
                requiredMark={false}
                initialValues={{
                  email: "user@user.com",
                  password: "123456",
                }}
                className="flex flex-col gap-4"
              >
                <Form.Item
                  name="email"
                  rules={[
                    { required: true, message: "Please input your email!" },
                    { type: "email", message: "Please enter a valid email!" },
                  ]}
                >
                  <Input size="large" placeholder="Email" />
                </Form.Item>
                <Form.Item
                  name="password"
                  rules={[
                    { required: true, message: "Please input your password!" },
                    // {
                    //   min: 6,
                    //   message: "Password must be at least 6 characters!",
                    // },
                  ]}
                >
                  <Input.Password size="large" placeholder="Password" />
                </Form.Item>
                <div className="flex justify-between">
                  <div className="select-none">
                    <Checkbox className="text-black/50!">Remember Me</Checkbox>
                  </div>
                  <div className="text-black/50 underline">Forgot Password</div>
                </div>
                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    block
                    size="large"
                    loading={loading}
                  >
                    Login
                  </Button>
                  <p className="pt-10!">
                    <Link to="/signup">Signup</Link>
                  </p>
                </Form.Item>
              </Form>
            </div>

            <div>
              <div className="flex items-center justify-between w-full mb-3">
                <div className="font-semibold">© Copyright 2026</div>
                <div className="text-blue-500">Terms &amp; Conditions</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // return (
  //   <div className="w-full h-screen flex items-center justify-center px-4 bg-linear-to-br from-green-100 to-green-300">
  //     <Spin spinning={loading}>
  //       <div className="flex flex-col justify-items-start gap-16 bg-gray-100 h-120 w-130 rounded-3xl ">
  //         <h1 className="text-center text-4xl font-bold mt-6">Login</h1>
  //         <div className="mx-10">
  //           <Form
  //             form={form}
  //             layout="vertical"
  //             style={{ maxWidth: 1000 }}
  //             initialValues={{ remember: true }}
  //             autoComplete="off"
  //             // onFinish={handleSubmit}
  //           >
  //             <div className="mb-6">
  //               <Form.Item
  //                 className="font-semibold! text-gray-500!"
  //                 label="Email/User id"
  //                 name="email"
  //                 rules={[
  //                   { required: true, message: "Please input your email!" },
  //                 ]}
  //                 initialValue={"user@user.com"}
  //               >
  //                 <Input />
  //               </Form.Item>
  //             </div>
  //             <Form.Item
  //               className="font-semibold! text-gray-500!"
  //               label="Password"
  //               name="password"
  //               rules={[
  //                 { required: true, message: "Please input your password!" },
  //               ]}
  //               initialValue={"123456"}
  //             >
  //               <Input.Password />
  //             </Form.Item>

  //             <Form.Item>
  //               <Button type="primary" htmlType="submit">
  //                 Submit
  //               </Button>
  //             </Form.Item>
  //           </Form>
  //         </div>
  //       </div>
  //     </Spin>
  //   </div>
  // );
}
