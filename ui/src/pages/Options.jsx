/* eslint-disable no-unused-vars */
import { Modal } from "antd";
import { useNavigate } from "react-router-dom";
import { BankOutlined, SettingOutlined } from "@ant-design/icons";

const iconStyle = {
  fontSize: 48,
};

const optionItems = [
  {
    key: 1,
    label: "Configuration",
    icon: <SettingOutlined style={iconStyle} />,
  },
  {
    key: 2,
    label: "Account Settings",
    icon: <BankOutlined style={iconStyle} />,
  },
];

export default function Options() {
  const navigate = useNavigate();

  const handleClose = () => {
    navigate(-1);
  };

  return (
    <Modal
      open
      footer={null}
      onCancel={handleClose}
      onOk={handleClose}
      width={700}
    >
      <div className="grid grid-cols-3 p-4">
        {optionItems.map((item) => (
          <div
            className="flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-gray-200 py-4 rounded"
            key={item.key}
          >
            {item.icon}
            <h3>{item.label}</h3>
          </div>
        ))}
      </div>
    </Modal>
  );
}
