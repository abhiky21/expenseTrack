import { Spin } from "antd";
import React from "react";

export default function Profile() {
  const [fileList, setFileList] = useState([
    {
      uid: "-1",
      name: "image.png",
      status: "done",
      url: "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
    },
  ]);
  return (
    <Spin>
      <div></div>
    </Spin>
  );
}
