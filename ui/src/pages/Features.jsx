/* eslint-disable no-unused-vars */
import { Button, Card, Input, Spin, Switch } from "antd";
import { useEffect, useState } from "react";
import { getFeatures, saveFeature } from "../services/services";

export default function Services() {
  const [loading, setLoading] = useState(false);
  const [records, setRecords] = useState([]);

  const getList = async () => {
    setLoading(true);
    const res = await getFeatures();
    setRecords(
      res.map((v) => ({
        ...v,
        key: v.id,
      })),
    );
    setLoading(false);
  };

  useEffect(() => {
    getList();
  }, []);

  const saveService = async (id, status) => {
    setLoading(true);
    console.log(id + " " + status);
    const msg = await saveFeature(id, status);
    getList();
    console.log("msg", msg);
    setLoading(false);
  };
  return (
    <Spin spinning={loading}>
      <div className="p-10">
        <Card title="Services">
          <div className="zeb-list flex flex-col w-[90%] mx-auto">
            {records.map((r) => (
              <div
                key={r.key}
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
            <Input className="w-100! p-3.5!" placeholder="Add new..." />
          </div>
        </Card>
      </div>
    </Spin>
  );
}
