import React from "react";
import { UploadOutlined } from "@ant-design/icons";
import { Button, message, Upload } from "antd";
import { useAuthStore } from "../store/auth.store";

function PIupload() {
  const { user } = useAuthStore();

  const props = {
    name: "profileImage",
    action: "http://localhost:8002/api/auth/upload",
    method: "POST",
    data: {
      userId: user?.id,
    },
    showUploadList: false,
    onChange(info) {
      if (info.file.status === "done") {
        message.success("Upload successful");
      } else if (info.file.status === "error") {
        message.error("Upload failed");
      }
    },
  };

  return (
    <Upload {...props}>
      <Button icon={<UploadOutlined />} className="rounded-full!"></Button>
    </Upload>
  );
}

export default PIupload;
