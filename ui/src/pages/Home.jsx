/* eslint-disable no-unused-vars */
import { Card, Spin } from "antd";
import ComingSoon from "../components/ComingSoon";
import { useState } from "react";
import expensList from "../utils/ExpensiveList";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const ap = expensList;
  return (
    <Spin spinning={loading}>
      <div className="flex items-center flex-col justify-center bg-gray-300 gap-4">
        {expensList.map((item) => (
          <Card key={item.id} className="w-3xl!">
            <div className="flex flex-row justify-between mb-6">
              <div className=" py-2">
                {" "}
                <span className="font-bold">{item.date}</span>{" "}
                <span className="bg-blue-400 p-1 font-semibold">
                  {item.day}
                </span>{" "}
                <span className="text-gray-500">{item.my}</span>
              </div>
              <div className="px-16 py-2 text-red-600 font-bold">
                ₹ {item.total_price}
              </div>
            </div>
            {item.items.map((subItems) => (
              <div key={subItems.key} className="grid grid-cols-[25%_55%_20%]">
                <div className="font-semibold text-gray-500">
                  {subItems.name}
                </div>

                <div>
                  <p className="font-semibold text-[12px]">
                    {subItems.item_name}
                  </p>
                  <p className=" text-[11px] text-gray-500">
                    {subItems.payment}
                  </p>
                </div>

                <div className="text-red-600">₹ {subItems.price}</div>
              </div>
            ))}
          </Card>
        ))}
      </div>
    </Spin>
  );
}
