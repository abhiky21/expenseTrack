import { Button, Form, Input, Spin } from "antd";
import { useState } from "react";
import { userLogin } from "../services/services";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/auth.store";

export default function Login() {
  const { setToken } = useAuthStore((state) => state);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  let navigate = useNavigate();

  const handleSubmit = async (value) => {
    try {
      console.log(value);
      setLoading(true);
      const { success, result } = await userLogin(value.email, value.password);
      if (success) {
        console.log("token ", result.token);
        navigate("/home");
        setLoading(false);
        setToken(result.token);
      }
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="w-full h-screen flex items-center justify-center px-4  bg-linear-to-br from-green-100 to-green-300">
      <Spin spinning={loading}>
        <div className="flex flex-col justify-items-start gap-4 bg-gray-100 h-120 w-130 rounded-3xl ">
          <h1 className="text-center text-4xl font-bold mt-6">Login</h1>
          <div className="mx-10 relative top-20">
            <Form
              form={form}
              layout="vertical"
              style={{ maxWidth: 1000 }}
              initialValues={{ remember: true }}
              autoComplete="off"
              onFinish={handleSubmit}
            >
              <div className="mb-6">
                <Form.Item
                  className="font-semibold! text-gray-500!"
                  label="Email/User id"
                  name="email"
                  rules={[
                    { required: true, message: "Please input your email!" },
                  ]}
                  initialValue={"user@user.com"}
                >
                  <Input />
                </Form.Item>
              </div>
              <Form.Item
                className="font-semibold! text-gray-500!"
                label="Password"
                name="password"
                rules={[
                  { required: true, message: "Please input your password!" },
                ]}
                initialValue={"123456"}
              >
                <Input.Password />
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit">
                  Submit
                </Button>
              </Form.Item>
            </Form>
          </div>
        </div>
      </Spin>
    </div>
  );
}
