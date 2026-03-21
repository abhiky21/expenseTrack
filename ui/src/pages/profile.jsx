import { Avatar, Button, Space, Spin } from "antd";
import { UserOutlined } from "@ant-design/icons";
import React from "react";
import PIupload from "../utils/PIupload";
import { useAuthStore } from "../store/auth.store";
import ComingSoon from "../components/ComingSoon";

export default function Profile() {
  const { user } = useAuthStore();

  const imageUrl = user?.photo ? `http://localhost:8002${user.photo}` : null;

  return (
    <div className="mt-10 m-20 ">
      <p className="text-4xl">Profile</p>
      <div className="grid grid-row-2 grid-cols-3  gap-4">
        <div className="flex justify-center overflow-hidden  bg-white rounded-xl h-[400px] ">
          <div className="bg-sky-800 h-30 w-screen relative">
            <div className="flex flex-col pt-10 gap-2 items-center">
              <Space vertical size={32}>
                <Avatar
                  shape="square"
                  size={96}
                  src={imageUrl}
                  icon={!imageUrl && <UserOutlined />}
                />
              </Space>
              <div className="relative left-14 bottom-10 ">
                <PIupload />
              </div>
              <h1 className="text-3xl font-bold">{user.name}</h1>
              <div className="flex gap-40 mt-4">
                <Button className="bg-gray-100!">Edit Profile</Button>
                <Button className="bg-green-400!">Transaction</Button>
              </div>
              <div className="grid lg:grid-cols-[100px_1fr] xl:grid-cols-[200px_1fr] pt-2 font-semibold">
                <p>Name : </p>
                <p>{user.name}</p>
                <p>Email: </p>
                <p>{user.email}</p>
                <p>Gender:</p>
                <p>Male</p>
                <p>country: </p>
                <p>India</p>
                <p>state: </p>
                <p>Delhi</p>
                <p>Language: </p>
                <p>Hindi</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded">
          <ComingSoon />
        </div>
        <div className="bg-white rounded">
          <ComingSoon />
        </div>
        <div className="bg-white rounded">
          <ComingSoon />
        </div>
      </div>
    </div>
  );
}
