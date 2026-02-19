import { App as AntdApp } from "antd";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  return (
    <AntdApp>
      <AppRoutes />
    </AntdApp>
  );
}
