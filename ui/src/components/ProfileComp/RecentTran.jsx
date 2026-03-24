import { useEffect, useState } from "react";
import { useAuthStore } from "../../store/auth.store";
import { transactionDetails } from "../../services/services";
import { Empty, Spin, App, Card } from "antd";

export default function RecentTran() {
  const { message } = App.useApp();
  const { user } = useAuthStore();
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);

  const getToday = () => new Date().toISOString().split("T")[0];

  const fetchRecTransaction = async (date) => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const { success, result } = await transactionDetails(date, user.id);

      if (success) {
        console.log(result);
        setData(result);
        setLoading(false);
      } else {
        message.error("Failed to fetch transactions");
      }
    } catch (error) {
      message.error(error.message);
      message.error("Something went wrong");
    }
  };

  useEffect(() => {
    if (!user?.id) return;
    const today = getToday();
    fetchRecTransaction(today);
  }, [user?.id]);

  return (
    <div>
      <p className="text-2xl font-bold pb-4">Recent Transaction</p>
      <Spin spinning={loading}>
        {data && data.expense?.length > 0 ? (
          <div
            className="mt-4 overflow-scroll max-h-[200px]"
            id="scrollbar-hide"
          >
            {/* LIST */}
            {data.expense.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-[25%_55%_20%] mb-3 pb-2 border-b border-gray-300"
              >
                {/* <div className="font-semibold text-gray-500">
                  {item.category}
                </div> */}

                <div>
                  <p className="font-semibold text-xl">{item.title}</p>
                  {/* <p className="text-sm text-gray-500">{item.payment}</p> */}
                </div>

                <div className="text-red-600 text-right text-lg font-semibold">
                  ₹ {Number(item.amount || 0).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-10">
            <Empty description="No transactions found" />
          </div>
        )}
      </Spin>
    </div>
  );
}
