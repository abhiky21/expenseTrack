/* eslint-disable no-unused-vars */
import { useEffect, useRef, useState } from "react";
import { Button, Card, Empty, Spin, message } from "antd";
import { transactionDetails } from "../../services/services";
import { useAuthStore } from "../../store/auth.store";

export default function Transaction() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);

  const { user } = useAuthStore();

  const requestIdRef = useRef(0);

  const cacheRef = useRef({});

  const getToday = () => new Date().toISOString().split("T")[0];
  const formatDate = (date) => date.toISOString().split("T")[0];

  const addDays = (dateStr, days) => {
    const d = new Date(dateStr);
    d.setDate(d.getDate() + days);
    return formatDate(d);
  };

  const isFutureDate = (dateStr) => {
    return new Date(dateStr) > new Date(getToday());
  };

  const getWeekDay = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      weekday: "short",
    });
  };

  // ---------------- FETCH ----------------
  const fetchTransactions = async (date) => {
    if (!user?.id) return;
    console.log(date);
    if (cacheRef.current[date]) {
      setData(cacheRef.current[date]);
      return;
    }

    setLoading(true);

    const currentRequestId = ++requestIdRef.current;

    try {
      const { success, result } = await transactionDetails(date, user.id);

      console.log("success: ", success, result.length);

      if (currentRequestId !== requestIdRef.current) return;

      if (success) {
        setData(result);
        cacheRef.current[date] = result;
      } else {
        setData(null);
        message.error("Failed to fetch transactions");
      }
    } catch (error) {
      message.error(error.message);
      if (currentRequestId !== requestIdRef.current) return;
      message.error("Something went wrong");
    } finally {
      if (currentRequestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  };

  const changeDate = (direction) => {
    const base = selectedDate || getToday();
    const newDate = addDays(base, direction);

    if (isFutureDate(newDate)) return;

    setSelectedDate(newDate);

    fetchTransactions(newDate);
  };

  // ---------------- INIT ----------------
  useEffect(() => {
    if (!user?.id) return;

    const today = getToday();
    setSelectedDate(today);
    fetchTransactions(today);
  }, [user?.id]);

  // ---------------- UI ----------------
  return (
    <div className="max-w-3xl mx-auto">
      <Spin spinning={loading}>
        {/* DATE NAVIGATION */}
        <div className="flex items-center justify-center gap-6 mt-10">
          <Button onClick={() => changeDate(-1)}>←</Button>

          <div className="text-lg font-semibold">
            {selectedDate}
            <span className="text-blue-500 ml-2">
              {getWeekDay(selectedDate)}
            </span>
          </div>

          <Button
            onClick={() => changeDate(1)}
            disabled={isFutureDate(addDays(selectedDate || getToday(), 1))}
          >
            →
          </Button>
        </div>
        <br />
        {/* DATA */}
        {data && data.length > 0 ? (
          <Card className="mt-4">
            {/* HEADER */}
            <div className="flex justify-between mb-6">
              <div>
                <span className="font-bold">{selectedDate}</span>
                <span className="bg-blue-500 px-2 py-1 font-semibold ml-2 text-white rounded">
                  {getWeekDay(selectedDate)}
                </span>
              </div>

              <div className="text-red-600 font-bold">
                ₹ {Number(data?.total || 0).toFixed(2)}
              </div>
            </div>

            {/* LIST */}
            {data.map((item) => (
              <div key={item.id} className="grid grid-cols-[25%_55%_20%] mb-3">
                <div className="font-semibold text-gray-500">
                  {item.category}
                </div>

                <div>
                  <p className="font-semibold text-sm">{item.title}</p>
                  <p className="text-xs text-gray-500">{item.payment}</p>
                </div>

                <div className="text-red-600 text-right">
                  ₹ {Number(item.amount || 0).toFixed(2)}
                </div>
              </div>
            ))}
          </Card>
        ) : (
          <div className="mt-10">
            <Empty description="No transactions found" />
          </div>
        )}
      </Spin>
    </div>
  );
}
