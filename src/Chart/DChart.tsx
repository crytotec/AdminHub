import { useEffect, useState } from "react";
import {
  Cell,
  Label,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import type { dechart } from "../Data/Dchart";
import type { ProductSet } from "../Data/Product";

function DChart() {
  const [dchart, setDchart] = useState<dechart[]>([]);

  const COLORS = ["#0088FE", "#FFBB28", "#00C49F"];

  useEffect(() => {
    const appset = async () => {
      const res = await fetch("https://fakestoreapi.com/products");
      const data:ProductSet[] = await res.json();

      const categoryCount: Record<string, number> = {};
      data.forEach((item) => {
        categoryCount[item.category] = (categoryCount[item.category] || 0) + 1;
      });

      // Convert to recharts format
      const chartData = Object.keys(categoryCount).map((key) => ({
        name: key,
        value: categoryCount[key],
      }));

      setDchart(chartData);
    };

    appset();
  }, []);

  const total = dchart.reduce((acc, sum) => acc + sum.value, 0);

  return (
    <div className="flex flex-col justify-center items-center w-full">
      <h2 className="font-bold mb-2">Monthly Piechart</h2>

      <div className="w-[200px] h-[250px] md:w-[350px] md:h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={dchart}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              dataKey="value"
            >
              {dchart.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
              <Label
                value={`Total ${total}`}
                position="center"
                style={{ fontSize: "14px", fontWeight: "bold" }}
              />
            </Pie>
            <Tooltip />

            <Legend
              wrapperStyle={{
                display: "flex",
                justifyContent: "center",
              }}
              content={(props) => {
                const isLarge = window.innerWidth >= 1024;
                return (
                  <div
                    className={`flex ${
                      isLarge
                        ? "flex-col items-start ml-4"
                        : "flex-row justify-center mt-2"
                    }`}
                  >
                    {props.payload?.map((entry, index) => (
                      <div
                        key={`item-${index}`}
                        className="flex items-center mx-2"
                      >
                        <span
                          className="inline-block w-3 h-3 mr-2"
                          style={{ backgroundColor: entry.color }}
                        />
                        <span>{entry.value}</span>
                      </div>
                    ))}
                  </div>
                );
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default DChart;
