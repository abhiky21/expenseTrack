/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import { App, Button, Card, Empty, Input, Spin, Switch } from "antd";
import { useEffect, useState } from "react";
import { getFeatures, saveFeature } from "../services/services";

export default function Services() {
  const [loading, setLoading] = useState(false);
  const [fd, setFd] = useState(null);
  const [records, setRecords] = useState([]);
  const [isActive, setIsActive] = useState(false);
  const { message } = App.useApp();

  const getList = async () => {
    try {
      setLoading(true);
      const res = await getFeatures();
      setRecords(
        res.map((v) => ({
          ...v,
          key: v.id,
        }))
      );
    } catch (error) {
      message.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getList();
  }, []);

  const saveService = async (id, name, status) => {
    setRecords((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isCompleted: status } : item
      )
    );
    try {
      const msg = await saveFeature(id, status);
      message.success("Updated");
    } catch (e) {
      setRecords((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, isCompleted: !status } : item
        )
      );
      message.error("Can't update");
    }
  };

  return (
    <Spin spinning={loading}>
      <div className="p-10">
        {records ? (
          <Card title="Services">
            <div className="zeb-list flex flex-col w-[90%] mx-auto">
              {records.map((r) => (
                <div
                  key={r.id}
                  className="flex flex-row justify-between p-4 rounded"
                >
                  <p>{r.name}</p>
                  <Switch
                    onChange={(value) => saveService(r.id, value)}
                    checked={r.isCompleted}
                  />
                </div>
              ))}
              <br />
              <div
                className={`border w-fit rounded-xl p-2 hover:border-sky-600 ${isActive ? "border-sky-600" : "border-gray-200"}`}
                onClick={() => setIsActive(true)}
                onBlur={() => setIsActive(false)}
              >
                <Input
                  placeholder="Add new category..."
                  className="w-100! border-0! focus:ring-0!"
                />

                <Button
                  className={
                    isActive ? "opacity-100" : "opacity-0 pointer-events-none"
                  }
                  type="primary"
                >
                  Save
                </Button>
              </div>
            </div>
          </Card>
        ) : (
          <Empty />
        )}
      </div>
    </Spin>
  );
}
