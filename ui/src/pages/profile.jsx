import { Avatar, Button, Space, Spin } from "antd";
import { UserOutlined } from "@ant-design/icons";
import React from "react";
import PIupload from "../utils/PIupload";
import { useAuthStore } from "../store/auth.store";
import ComingSoon from "../components/ComingSoon";
import DoughnutChart from "../utils/DoughnutChart";
import LineChart from "../utils/LineChart";
export default function Profile() {
  const { user } = useAuthStore();

  const imageUrl = user?.photo ? `http://localhost:8002${user.photo}` : null;

  return (
    <div className="mt-10 m-10">
      <p className="text-4xl mb-6">Profile</p>
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2 xl:grid-cols-[300px_1fr_300px]">
        {/* Left Profile Card */}
        <div className="flex justify-center overflow-hidden bg-white rounded-xl max-w-[300px]  row-span-2">
          <div className="bg-sky-800 h-24 w-screen relative rounded-b-4xl">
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
              <div className="flex gap-10 mt-4">
                <Button className="bg-gray-100!">Edit Profile</Button>
                <Button className="bg-green-400!">Transaction</Button>
              </div>
              <div className="pt-2 font-semibold space-y-2">
                <div className="flex">
                  <p className="w-24">Name:</p>
                  <p>{user.name}</p>
                </div>

                <div className="flex">
                  <p className="w-24">Email:</p>
                  <p>{user.email}</p>
                </div>

                <div className="flex">
                  <p className="w-24">Gender:</p>
                  <p>Male</p>
                </div>

                <div className="flex">
                  <p className="w-24">Country:</p>
                  <p>India</p>
                </div>

                <div className="flex">
                  <p className="w-24">State:</p>
                  <p>Delhi</p>
                </div>

                <div className="flex">
                  <p className="w-24">Language:</p>
                  <p>Hindi</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Center top card */}
        <div className=" bg-white rounded ">
          <p>Your Expense Snapshot</p>
          <div className="flex justify-between">
            <DoughnutChart />
            <LineChart />
          </div>
        </div>
        {/* Right top card */}
        <div className="bg-white rounded w-full">
          <ComingSoon />
        </div>
        {/* Right bottom card */}
        <div className="bg-white rounded w-full">
          <ComingSoon />
        </div>
        {/* Center bottom card */}
        <div className="bg-white rounded w-full">
          <ComingSoon />
        </div>
      </div>
    </div>
  );
}
