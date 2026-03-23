import { Avatar, Button, Card, Space, Spin } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { useAuthStore } from "../store/auth.store";
import PIupload from "../utils/PIupload";
import ComingSoon from "../components/ComingSoon";
import DoughnutChart from "../utils/DoughnutChart";
import LineChart from "../utils/LineChart";

export default function Profile() {
  const { user } = useAuthStore();

  const layout = {
    borderRadius: "20px",
  };

  const imageUrl = user?.photo ? `http://localhost:8002${user.photo}` : null;

  return (
    <div className="mt-10 m-10">
      <p className="text-4xl mb-6">Profile</p>
      <div className="grid gap-6 grid-cols-1 2xl:grid-cols-[300px_1fr] 3xl:grid-cols-[300px_1fr_300px]">
        {/* Left Profile Card */}

        <div className="flex bg-white justify-center overflow-hidden rounded-3xl  max-w-[300px]  ">
          {/* <Card style={{ padding: "0px" }}> */}
          <div className="bg-sky-800 h-24 w-screen relative rounded-b-4xl">
            <div className="flex flex-col pt-10 gap-2 items-center z-1">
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
          {/* </Card> */}
        </div>

        {/* Center top card */}
        <div className="min-w-[600px] flex flex-col gap-6">
          <Card style={layout}>
            <div className="flex justify-between rounded-2xl">
              <DoughnutChart />
              <LineChart />
            </div>
          </Card>
          {/* Right bottom card */}

          <Card style={layout}>
            <div className="flex justify-between">
              <DoughnutChart />
              <LineChart />
            </div>
          </Card>
        </div>

        {/* Right top card */}
        <div className="  max-w-[300px] flex flex-col gap-6">
          <Card style={layout}>
            <p>Quick Action</p>
            <ComingSoon />
          </Card>
          <Card style={layout}>
            <p>Recent</p>

            <ComingSoon />
          </Card>
        </div>
      </div>
    </div>
  );
}
