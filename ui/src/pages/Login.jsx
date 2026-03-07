import { Button, Form, Input } from "antd";

export default function Login() {
  const [form] = Form.useForm();
  return (
    <div className="w-full h-screen flex items-center justify-center px-4 bg-gray-50">
      <div className="flex flex-col justify-items-start gap-4 bg-gray-100 h-140 w-130 rounded-3xl bg-linear-to-br from-green-100 to-green-300">
        <h1 className="text-center text-4xl font-bold mt-6">Login</h1>
        <div className="mx-10 relative top-20">
          <Form form={form}>
            <div className="mb-6">
              <label className="font-semibold text-gray-500">
                Email/User id
              </label>
              <Input />
            </div>
            <label className="font-semibold text-gray-500">Password</label>
            <Input />
            <Button className="w-full mt-10" type="primary">
              Login
            </Button>
          </Form>
        </div>
      </div>
    </div>
  );
}
