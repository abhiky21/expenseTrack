/* eslint-disable no-unused-vars */
import { Button, Form, Input } from "antd";

const inputStyle = {
  width: 380,
  height: 50,
  borderRadius: 10,
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

export default function NewUser({ onFinish, loading }) {
  const check = (values) => {
    console.log(values);
  };

  const [form] = Form.useForm();

  return (
    <Form
      name="signup"
      form={form}
      layout="verticle"
      onFinish={onFinish}
      autoComplete="off"
      style={formStyle}
    >
      <Form.Item
        name="name"
        // rules={[
        //   {
        //     required: true,
        //     message: "Please enter your name",
        //   },
        // ]}
      >
        <Input placeholder="Enter your name" style={inputStyle} />
      </Form.Item>

      <Form.Item
        name="email"
        // rules={[
        //   {
        //     required: true,
        //     message: "Please enter your name",
        //   },
        // ]}
      >
        <Input placeholder="Enter your email" style={inputStyle} />
      </Form.Item>

      <Form.Item
        name="password"
        // rules={[
        //   {
        //     required: true,
        //     message: "Please enter a password",
        //   },
        // ]}
      >
        <Input.Password placeholder="Enter your password" style={inputStyle} />
      </Form.Item>

      <Form.Item
        name="cnf_password"
        dependencies={["password"]}
        // rules={[
        //   {
        //     required: true,
        //     message: "Please confirm your password",
        //   },
        //   ({ getFieldValue }) => ({
        //     validator(_, value) {
        //       if (!value || getFieldValue("password") === value) {
        //         return Promise.resolve();
        //       }
        //       return Promise.reject(new Error("Passwords do not match"));
        //     },
        //   }),
        // ]}
      >
        <Input.Password placeholder="Confirm password" style={inputStyle} />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading}>
          Register
        </Button>
      </Form.Item>
    </Form>
  );
}
