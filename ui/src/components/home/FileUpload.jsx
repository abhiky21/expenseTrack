import { useState, useEffect, useRef } from "react";
import { App } from "antd";
import {
  UploadOutlined,
  LoadingOutlined,
  EyeOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { uploadFile } from "../../services/file.service";

export default function FileUpload(props) {
  const {
    onUpload = () => {},
    icon = null,
    label = "Upload",
    initialValue = null,
    mode = "single",
    width = "100px",
    height = "80px",
    img_width = "",
    img_quality = "",
  } = props; //mode=single|list
  const { message } = App.useApp();
  const [uploading, setUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const inputRef = useRef();

  const upload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png"];
    if (!allowedTypes.includes(file.type)) {
      message.error("Only JPG and PNG files are allowed");
      e.target.value = "";
      return;
    }

    setUploading(true);
    const {
      success,
      message: msg,
      result,
    } = await uploadFile(file, img_width, img_quality);
    setUploading(false);
    if (success) {
      const { path, url } = result;
      if (mode === "single") {
        setUploadedFiles([{ path, url }]);
        onUpload({ path, url });
      } else {
        const newUploadedFiles = [...uploadedFiles];
        newUploadedFiles.push({ path, url });
        setUploadedFiles(newUploadedFiles);
        onUpload(newUploadedFiles);
      }
    } else {
      message.error(msg);
    }
    e.target.value = "";
  };

  const remove = (path) => {
    const newData = uploadedFiles.filter((f) => f.path !== path);
    setUploadedFiles(newData);
    if (mode === "single") {
      onUpload(null);
    } else {
      onUpload(newData);
    }
  };

  useEffect(() => {
    if (initialValue) {
      if (Array.isArray(initialValue)) {
        setUploadedFiles([...initialValue.filter((v) => v.path && v.url)]);
      } else {
        if (initialValue.path && initialValue.url) {
          setUploadedFiles([{ ...initialValue }]);
        } else {
          setUploadedFiles([]);
        }
      }
    } else {
      setUploadedFiles([]);
    }
  }, [initialValue]);

  const bxTw = `
    rounded-[6px] 
    cursor-pointer 
    select-none 
    border 
    border-gray-300 
    flex 
    items-center 
    justify-center 
    overflow-hidden 
    group
  `;

  return (
    <div className="flex flex-wrap gap-2">
      {uploadedFiles.map((item) => (
        <div
          key={item.path}
          className={`${bxTw} bg-white p-[7px] relative`}
          style={{ width, height }}
        >
          <img src={item.url} alt="" className="w-full h-full object-cover" />

          {/* Overlay shown on hover */}
          <div className="absolute m-[7px] inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity">
            <EyeOutlined
              className="!text-white text-xl hover:!text-blue-400"
              onClick={() => window.open(item.url, "_blank")}
            />
            <DeleteOutlined
              className="!text-white text-xl hover:!text-red-400"
              onClick={() => remove(item.path)}
            />
          </div>
        </div>
      ))}

      {(mode !== "single" || !uploadedFiles?.length) && (
        <div
          onClick={() => inputRef.current.click()}
          className={`${bxTw} bg-black/5 border-dashed gap-1 ${
            uploading ? "pointer-events-none" : ""
          }`}
          style={{ width, height }}
        >
          <div>
            {uploading ? <LoadingOutlined spin /> : icon || <UploadOutlined />}
          </div>
          <div className="leading-none">{label}</div>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        className="!hidden"
        onChange={(e) => upload(e)}
      />
    </div>
  );
}
