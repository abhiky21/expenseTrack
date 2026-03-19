import { Avatar, Space, Spin } from "antd";
import { UserOutlined } from "@ant-design/icons";
import React from "react";
import PIupload from "../utils/PIupload";
import { useAuthStore } from "../store/auth.store";

export default function Profile() {
  const { user } = useAuthStore();

  const imageUrl = user?.photo ? `http://localhost:8002${user.photo}` : null;

  return (
    <div className="mt-10 mr-20 flex justify-end ">
      <div className="flex flex-col items-end">
        <div>
          <Space vertical size={32}>
            <Avatar
              shape="square"
              size={96}
              src={imageUrl}
              icon={!imageUrl && <UserOutlined />}
            />
          </Space>
          <div className="relative top-[-20px] right-[-10px] flex justify-end">
            <PIupload />
          </div>
        </div>
        <div className="mt-4 border-b-2 w-96 border-gray-500">
          <p className="text-3xl text-right py-2 ">{user.name}</p>
        </div>
        <div className="flex justify-start pt-4">
          <div className="relative right-20">
            <p className="font-semibold text-gray-600 text-2xl">
              Contact Information
            </p>
            <div className="flex gap-20 pt-2">
              <p>Email: </p>
              <p>{user.email}</p>
            </div>
            <div className="flex gap-20 pt-2">
              <p>Phone: </p>
              <p>{user.phone}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
