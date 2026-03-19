/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import { App, Button, Card, Empty, Input, Spin, Switch } from "antd";
import { useEffect, useState } from "react";
import { getFeatures, saveFeature } from "../services/services";

export default function Services() {
  const [loading, setLoading] = useState(false);
  const [records, setRecords] = useState([]);
  const [newRecord, setNewRecord] = useState("");
  const [isActive, setIsActive] = useState(false);
  const [creating, setCreating] = useState(false);

  const { message } = App.useApp();

  // ---------------- FETCH ----------------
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
      message.error(error?.message || "Failed to load");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getList();
  }, []);

  // ---------------- UPDATE ----------------
  const updateService = async (id, isCompleted) => {
    // optimistic update
    setRecords((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isCompleted } : item))
    );

    try {
      await saveFeature({ id, isCompleted });
      message.success("Updated");
    } catch (e) {
      // rollback
      setRecords((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, isCompleted: !isCompleted } : item
        )
      );
      message.error("Update failed");
    }
  };

  // ---------------- CREATE ----------------
  const createService = async () => {
    const name = newRecord.trim();

    if (!name) {
      message.warning("Name cannot be empty");
      return;
    }

    try {
      setCreating(true);

      await saveFeature({ name });

      await getList(); // source of truth

      setNewRecord("");
      message.success("Created");
    } catch (e) {
      message.error("Create failed");
    } finally {
      setCreating(false);
    }
  };

  // ---------------- UI ----------------
  return (
    <Spin spinning={loading}>
      <div className="p-10">
        {records.length > 0 ? (
          <Card title="Services">
            <div className="flex flex-col w-[90%] mx-auto">
              {records.map((r) => (
                <div key={r.id} className="flex justify-between p-4 rounded">
                  <p>{r.name}</p>
                  <Switch
                    checked={r.isCompleted}
                    onChange={(value) => updateService(r.id, value)}
                  />
                </div>
              ))}

              <br />

              {/* INPUT BLOCK (your design preserved) */}
              <div
                className={`border w-fit rounded-xl p-2 hover:border-sky-600 ${
                  isActive ? "border-sky-600" : "border-gray-200"
                }`}
              >
                <Input
                  placeholder="Add new category..."
                  className="w-100! border-0! focus:ring-0!"
                  value={newRecord}
                  onFocus={() => setIsActive(true)}
                  onChange={(e) => setNewRecord(e.target.value)}
                  onBlur={() => {
                    // delay to allow button click
                    setTimeout(() => setIsActive(false), 150);
                  }}
                />

                <Button
                  type="primary"
                  loading={creating}
                  className={
                    isActive ? "opacity-100" : "opacity-0 pointer-events-none"
                  }
                  onMouseDown={(e) => e.preventDefault()} // critical fix
                  onClick={createService}
                >
                  Save
                </Button>
              </div>
            </div>
          </Card>
        ) : (
          <Empty description="No services found" />
        )}
      </div>
    </Spin>
  );
}
