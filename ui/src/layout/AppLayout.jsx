import { Button, Layout } from "antd";
import Nav from "../components/Nav";
import LogoutIcon from "../components/icons/Logout";
import { useAuthStore } from "../store/auth.store";
import { Outlet, useNavigate } from "react-router-dom";

const { Sider, Content } = Layout;

const layoutStyle = {
  overflow: "hidden",
  minHeight: "100vh",
};

const siderStyle = {
  padding: "20px 12px",
  color: "#fff",
  // background: "linear-gradient(to bottom right, #0f172a, #1e293b, #334155)",
  background: "linear-gradient(to bottom right, #020617, #0f172a, #1e293b)",
};

const contentStyle = {
  background: "linear-gradient(to bottom, #e2e8f0, #f1f5f9, #f8fafc)",
};

export default function AppLayout() {
  const navigate = useNavigate();
  const { removeToken } = useAuthStore((state) => state);

  const handleLogout = () => {
    console.log("Logging out");
    removeToken();
    navigate("/login");
  };

  return (
    <Layout style={layoutStyle}>
      <Sider width={240} style={siderStyle}>
        <div className="w-4/5 mx-auto">
          <img src="logo-text.png" alt="" />
        </div>
        <div className="flex flex-col justify-between h-full py-16">
          <Nav />
          <Button
            className="text-gray-200! "
            type="text"
            onClick={handleLogout}
          >
            <LogoutIcon /> Log out
          </Button>
        </div>
      </Sider>
      <Content style={contentStyle}>
        <Outlet />
      </Content>
    </Layout>
  );
}
