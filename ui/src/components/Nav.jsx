import { Menu, ConfigProvider } from "antd";
import {
  AppstoreOutlined,
  BankOutlined,
  BarChartOutlined,
  DashOutlined,
} from "@ant-design/icons";

const items = [
  {
    label: "Overview",
    key: "/home",
    icon: <AppstoreOutlined />,
  },
  {
    label: "Statics",
    key: "/statics",
    icon: <BarChartOutlined />,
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
];

export default function Nav() {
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
      <Menu mode="inline" items={items} />
    </ConfigProvider>
  );
}
