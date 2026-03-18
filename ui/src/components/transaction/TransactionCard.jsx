/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { Button, Card, Empty, Form, Input, Spin, message } from "antd";
import { expCatSave, transactionDetails } from "../../services/services";
import { useAuthStore } from "../../store/auth.store";

export default function Transaction() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);

  const { user } = useAuthStore();

  // Utility: get today's date
  const getToday = () => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(today.getDate()).padStart(2, "0")}`;
  };

  // Fetch transactions
  const fetchTransactions = async (date) => {
    if (!user?.id) return;

    setLoading(true);
    try {
      const { success, result } = await transactionDetails(date, user.id);

      if (success) {
        setData(result);
        setSelectedDate(date);
      } else {
        setData(null);
        message.error("Failed to fetch transactions");
      }
    } catch (error) {
      console.error(error);
      message.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    if (!user?.id) return;

    const today = getToday();
    fetchTransactions(today);
  }, [user?.id]);

  // Form submit: date
  const handleDateSubmit = ({ date }) => {
    if (!date) return;
    fetchTransactions(date);
  };

  // Form submit: category
  const handleExpCatSubmit = async ({ name }) => {
    if (!user?.id || !name) return;

    setLoading(true);
    try {
      const { success } = await expCatSave(name, user.id);

      if (success) {
        message.success("Category saved");

        // refresh current data
        if (selectedDate) {
          fetchTransactions(selectedDate);
        }
      } else {
        message.error("Failed to save category");
      }
    } catch (error) {
      console.error(error);
      message.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ml-10">
      <Spin spinning={loading}>
        {/* Forms */}
        <div className="flex flex-row gap-4 mt-10">
          <Form
            className="flex gap-4"
            onFinish={handleDateSubmit}
            initialValues={{ date: getToday() }}
          >
            <Form.Item name="date">
              <Input type="date" />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit">
                Find
              </Button>
            </Form.Item>
          </Form>

          <Form className="flex gap-4" onFinish={handleExpCatSubmit}>
            <Form.Item name="name">
              <Input type="text" placeholder="expense name" />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit">
                Save
              </Button>
            </Form.Item>
          </Form>
        </div>

        {/* Data Display */}
        {data && data.expense?.length > 0 ? (
          <Card className="w-3xl mt-4">
            {/* Header */}
            <div className="flex justify-between mb-6">
              <div>
                <span className="font-bold">{data?.date?.date}</span>{" "}
                <span className="bg-blue-400 p-1 font-semibold">
                  {data?.date?.weekDay}
                </span>{" "}
                <span className="text-gray-500">{data?.date?.yearMonth}</span>
              </div>

              <div className="text-red-600 font-bold">₹ {data.total}</div>
            </div>

            {/* Expenses */}
            {data.expense.map((item) => (
              <div
                key={item.id || item.title}
                className="grid grid-cols-[25%_55%_20%] mb-2"
              >
                <div className="font-semibold text-gray-500">
                  {item.category}
                </div>

                <div>
                  <p className="font-semibold text-[12px]">{item.title}</p>
                  <p className="text-[11px] text-gray-500">{item.payment}</p>
                </div>

                <div className="text-red-600">₹ {item.amount}</div>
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
