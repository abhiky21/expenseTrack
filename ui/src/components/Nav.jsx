import { Menu, ConfigProvider } from "antd";
import {
  AppstoreOutlined,
  BankOutlined,
  BarChartOutlined,
  CustomerServiceOutlined,
  DashOutlined,
  ProfileOutlined,
  TransactionOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";

const items = [
  {
    label: "Overview",
    key: "/home",
    icon: <AppstoreOutlined />,
  },
  // {
  //   label: "Statics",
  //   key: "/statics",
  //   icon: <BarChartOutlined />,
  // },
  {
    label: "Transactions",
    key: "/transactions",
    icon: <TransactionOutlined />,
  },
  {
    label: "Accounts",
    key: "/accounts",
    icon: <BankOutlined />,
  },
  {
    label: "Options",
    key: "/options",
    icon: <DashOutlined />,
  },
  {
    label: "Services",
    key: "/serv",
    icon: <CustomerServiceOutlined />,
  },
  {
    label: "Profile",
    key: "/profile",
    icon: <ProfileOutlined />,
  },
];

export default function Nav() {
  const navigate = useNavigate();

  const location = useLocation();

  return (
    <ConfigProvider
      theme={{
        components: {
          Menu: {
            itemBg: "transparent",
            itemSelectedBg: "#ffffff1a",
            itemHoverBg: "#ffffff0d",
            itemActiveBg: "#ffffff0d",

            itemColor: "#ffffff",
            itemHoverColor: "#ffffff",
            itemSelectedColor: "#ffffff",
          },
        },
      }}
    >
      <Menu
        mode="inline"
        items={items}
        selectedKeys={[location.pathname]}
        onClick={(item) => {
          if (item.key === "/options") {
            navigate(item.key, { state: { background: location } });
          } else {
            navigate(item.key);
          }
        }}
      />
    </ConfigProvider>
  );
}
