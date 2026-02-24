/* eslint-disable no-unused-vars */
import { Button, Card, Input, Spin, Switch } from "antd";
import { useState } from "react";

export default function Services() {
  const [loading, setLoading] = useState(false);
  const records = [
    { id: 1, name: "A", status: 1 },
    { id: 2, name: "B", status: 1 },
    { id: 3, name: "C", status: 0 },
    { id: 4, name: "D", status: 1 },
    { id: 5, name: "E", status: 0 },
  ];

  return (
    <Spin spinning={loading}>
      <div className="p-10">
        <Card title="Services">
          <div className="zeb-list flex flex-col w-[90%] mx-auto">
            {records.map((r) => (
              <div
                key={r.id}
                className="flex flex-row justify-between p-4 rounded"
              >
                <p>{r.name}</p>
                <Switch checked={r.status} />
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
