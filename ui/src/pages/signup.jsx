import { Link, useNavigate } from "react-router-dom";
import { Button, Form, Input, message } from "antd";
import LoginLogo from "../assets/loginLogo.png";
import { userSignup } from "../services/services.js";
import { useAuthStore } from "../store/auth.store.js";
import { useState } from "react";

export default function SignUp() {
  const { setToken, setUser } = useAuthStore((state) => state);
  const [loading, setLoading] = useState(false);
  let navigate = useNavigate();
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    try {
      const { success, result } = await userSignup(
        values.name,
        values.email,
        values.password,
      );
      message.success("Signup successfully.");
      console.log("success: ", success);
      console.log("result:", result);

      if (success) {
        navigate("/home");
        setUser(result.result);
        setToken(result.token);
        console.log(result);
      }
    } catch (error) {
      message.error(error.message);
      message.error(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  //   const onFinishFailed = (errorInfo) => {
  //     console.log("Failed:", errorInfo);
  //   };

  return (
    <div className="flex items-center justify-center py-10 min-h-[80vh] my-10">
      <div className="bg-gray-200 shadow-md rounded-lg p-10 w-full max-w-md">
        <div className="flex">
          <img className="w-10 h-10 mr-4" src={LoginLogo} alt="" />

          <h2 className="text-center mb-6 font-semibold text-2xl text-gray-700">
            Personal Expense Tracker
          </h2>
        </div>
        <Form
          name="signup"
          form={form}
          layout="vertical"
          style={{ maxWidth: 1000 }}
          initialValues={{ remember: true, layout: "horizontal" }}
          onFinish={onFinish}
          //   onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item
            name="name"
            rules={[{ required: true, message: "Please input your name" }]}
          >
            <Input placeholder="Enter your name" />
          </Form.Item>

          <Form.Item
            name="email"
            rules={[
              {
                required: true,
                type: "email",
                message: "Please input your email!",
              },
            ]}
          >
            <Input placeholder="Enter your email" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input.Password placeholder="Enter password" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Submit
            </Button>
            <p style={{ marginTop: "10px" }}>
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}
