import { Input } from "antd";

export default function Login() {
  return (
    <div className="w-full h-screen flex items-center justify-center px-4 bg-gray-50">
      <div className="flex flex-col gap-4 bg-gray-100 h-160 w-130 rounded-3xl bg-gradient-to-br from-blue-100 to-indigo-100">
        <div>
          <label>User id</label>
          <Input />
        </div>
        <label>Password</label>
        <Input />
      </div>
    </div>
  );
}
