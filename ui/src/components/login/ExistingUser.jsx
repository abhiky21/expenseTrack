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

export default function ExistingUser({ onFinish, loading }) {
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
      <Form.Item name="email">
        <Input placeholder="Enter your email" style={inputStyle} />
      </Form.Item>

      <Form.Item name="password">
        <Input.Password placeholder="Enter your password" style={inputStyle} />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading}>
          Login
        </Button>
      </Form.Item>
    </Form>
  );
}
