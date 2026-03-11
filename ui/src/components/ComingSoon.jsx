import { Button, Result } from "antd";
import { SmileOutlined } from "@ant-design/icons";

export default function ComingSoon({ text }) {
  return (
    <div className="flex justify-center">
      <Result
        icon={<SmileOutlined />}
        title={text?.length ? `Working on ${text}` : "Coming Soon"}
        extra={<Button type="primary">Ok</Button>}
      />
    </div>
  );
}
