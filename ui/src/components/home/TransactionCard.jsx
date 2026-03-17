/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { Button, Card, Empty, Form, Input, Spin } from "antd";
import { expCatSave, transactionDetails } from "../../services/services";
import { useAuthStore } from "../../store/auth.store";

export default function Transaction() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const { user } = useAuthStore();
  console.log(user?.id);

  const handleDate = async (value) => {
    try {
      const { success, result } = await transactionDetails(
        value.date,
        user?.id,
      );
      console.log(result);
      if (success) {
        setData(result);
      }
    } catch (error) {
      console.error("error", error);
    }
  };

  useEffect(() => {
    const today = new Date();
    const date =
      today.getFullYear() +
      "-" +
      String(today.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(today.getDate()).padStart(2, "0");
    handleDate({ date });
  }, []);

  const handleExpCat = async (value) => {
    try {
      const { success, result } = await expCatSave(value.name, user.id);
      console.log(result);

      // if (success) {
      //   handleDate();
      // }
    } catch (error) {
      console.error("error", error);
    }
  };

  return (
    <div>
      <Spin spinning={loading}>
        <div className="flex flex-col gap-4 ml-10">
          <div className="flex flex-row gap-4 ">
            <Form className="w-md! mt-10! flex gap-4!" onFinish={handleDate}>
              <Form.Item name="date">
                <Input type="date" />
              </Form.Item>
              <Form.Item>
                <Button type="primary" htmlType="submit">
                  Find
                </Button>
              </Form.Item>
            </Form>

            <Form className="w-md! mt-10! flex gap-4!" onFinish={handleExpCat}>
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
          {data != null ? (
            <Card key={data.id} className="w-3xl!">
              <div className="flex flex-row justify-between mb-6">
                <div className=" py-2">
                  <span className="font-bold">{data?.date?.date}</span>{" "}
                  <span className="bg-blue-400 p-1 font-semibold">
                    {data?.date?.weekDay}
                  </span>{" "}
                  <span className="text-gray-500">{data?.date?.yearMonth}</span>
                </div>
                <div className="px-16 py-2 text-red-600 font-bold">
                  ₹ {data.total}
                </div>
              </div>
              {data?.expense?.map((subItems) => (
                <div key={subItems.id} className="grid grid-cols-[25%_55%_20%]">
                  <div className="font-semibold text-gray-500">
                    {subItems.expense_cat}
                  </div>

                  <div>
                    <p className="font-semibold text-[12px]">
                      {subItems.title}
                    </p>
                    <p className=" text-[11px] text-gray-500">
                      {subItems.payment}
                    </p>
                  </div>

                  <div className="text-red-600">₹ {subItems.amount}</div>
                </div>
              ))}
            </Card>
          ) : (
            <Empty />
          )}
        </div>
      </Spin>
    </div>
  );
}
