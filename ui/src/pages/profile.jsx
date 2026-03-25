import { Avatar, Button, Card, Form, Input } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { useAuthStore } from "../store/auth.store";
import PIupload from "../utils/PIupload";
import DoughnutChart from "../utils/DoughnutChart";
import LineChart from "../utils/LineChart";
import RecentTran from "../components/ProfileComp/RecentTran";
import { useState } from "react";

export default function Profile() {
  const [editProfile, setEditProfile] = useState(false);

  const { user } = useAuthStore();

  const layout = {
    borderRadius: "20px",
  };

  const imageUrl = user?.photo ? `http://localhost:8002${user.photo}` : null;

  return (
    <div className="mt-10 m-10">
      <p className="text-4xl mb-6">Profile</p>
      <div className="grid gap-6 grid-cols-1 xl:grid-cols-[300px_1fr] 2xl:grid-cols-[300px_1fr_300px] 3xl:grid-cols-[300px_1fr_300px]">
        {/* Left Profile Card */}
        <div className="flex justify-center bg-white overflow-hidden rounded-3xl min-w-[300px] min-h-[400px]">
          <div className="bg-sky-800 h-24 w-screen relative rounded-b-4xl">
            <div className="flex flex-col pt-10 gap-2 items-center">
              <Avatar
                shape="square"
                size={96}
                src={imageUrl}
                icon={!imageUrl && <UserOutlined />}
              />
              <div className="relative left-14 bottom-10 ">
                <PIupload />
              </div>
              <h1 className="text-3xl font-bold">{user.name}</h1>
              {!editProfile && (
                <div className="flex gap-10 mt-4">
                  <Button
                    className="bg-gray-100!"
                    onClick={() => setEditProfile(true)}
                  >
                    Edit Profile
                  </Button>
                  <Button className="bg-green-400!">Transaction</Button>
                </div>
              )}
              {editProfile ? (
                <Form
                  name="signup"
                  // form={form}
                  layout="verticle"
                  // onFinish={onFinish}
                  autoComplete="off"
                  // style={formStyle}
                >
                  <Form.Item
                    name="name"
                    rules={[
                      {
                        required: true,
                        message: "Please enter your name",
                      },
                    ]}
                  >
                    <Input placeholder="Enter your name" />
                  </Form.Item>

                  <Form.Item
                    name="phone"
                    rules={[
                      {
                        required: true,
                        message: "Please enter your phone no.",
                      },
                    ]}
                  >
                    <Input placeholder="Enter your phone no." />
                  </Form.Item>

                  <Form.Item
                    name="language"
                    rules={[
                      {
                        required: true,
                        message: "Please enter language",
                      },
                    ]}
                  >
                    <Input.Password
                      placeholder="Enter your language"
                      // style={inputStyle}
                    />
                  </Form.Item>
                  <Form.Item>
                    <Button
                      type="primary"
                      htmlType="submit"
                      // loading={loading}
                      onClick={() => setEditProfile(false)}
                    >
                      Save
                    </Button>
                  </Form.Item>
                </Form>
              ) : (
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
              )}
            </div>
          </div>
        </div>

        {/* Center top card */}
        <div className="min-w-[600px] flex flex-col gap-6">
          <Card style={layout}>
            <p>Financial Snapshot</p>
            <div className="flex justify-between rounded-2xl">
              <DoughnutChart />
              <LineChart />
            </div>
          </Card>
          <Card style={layout}>
            <p className="text-2xl font-bold pb-4">Quick Summary</p>
            <div className="grid grid-cols-[33%_33%_34%] text-center text-2xl font-semibold">
              <div className="pr-6 py-2 border-r-2 border-gray-200">
                <p className="text-gray-700">Total Monthly Budget</p>
                <p className="font-bold text-4xl">₹ 40,000</p>
              </div>
              <div className="border-r-2 border-gray-200">
                <p className="text-gray-700">Spent</p>
                <p className="font-bold text-4xl">₹ 10,000</p>
              </div>
              <div className="text-green-600">
                <p>Savings</p>
                <p className="font-bold text-4xl">₹ 30,000</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Right top card */}
        <div className="min-w-[300px] flex flex-row 2xl:flex-col gap-6">
          <Card style={layout} className="min-w-[300px]!">
            <p className="text-2xl font-bold pb-4">Quick Actions</p>
            <div className="flex flex-col gap-2">
              <Button className="bg-sky-900! text-white!">Add Expense</Button>
              <Button className="bg-green-700! text-white!">
                Set a New Goal
              </Button>
              <Button className="bg-gray-100! ">View Monthely Report</Button>
            </div>
          </Card>
          <Card style={layout}>
            <RecentTran />
          </Card>
        </div>
      </div>
    </div>
  );
}
