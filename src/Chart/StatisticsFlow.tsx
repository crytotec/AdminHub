import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import type { Spark } from "../Data/Sparking";
import { useEffect, useState } from "react";
import type { ProductSet } from "../Data/Product";

// Define product type (from FakeStore API)

function StatisticsFlow() {
  const [data, setData] = useState<Spark[]>([]);

  useEffect(() => {
    const appset = async () => {
      const res = await fetch("https://fakestoreapi.com/products");
      const products: ProductSet[] = await res.json();

      const categoryCount: Record<string, number> = {};
      products.forEach((item) => {
        categoryCount[item.category] = (categoryCount[item.category] || 0) + 1;
      });

      const chartData = Object.keys(categoryCount).map((key) => ({
        name: key,
        value: categoryCount[key],
      }));

      setData(chartData);
    };

    appset();
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <h2 className="text-xl font-bold mb-4">My Skills</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 10, right: 30, left: 50, bottom: 10 }}
        >
          {/* Category names */}
          <YAxis
            dataKey="name"
            type="category"
            tick={{ fontSize: 14, fontWeight: "bold" }}
          />
          {/* Values */}
          <XAxis type="number" domain={[0, 100]} hide />
          <Tooltip />

          <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={20}>
            {data.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={["#0088FE", "#00C49F", "#FFBB28", "#FF8042"][index % 4]}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default StatisticsFlow;
