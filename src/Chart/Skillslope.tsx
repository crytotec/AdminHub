import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import type { dechart } from "../Data/Dchart";
import { useState, useEffect } from "react";
import type { ProductSet } from "../Data/Product";


function Skillslope() {
  const [data, setData]=useState<dechart[]>([])

  useEffect(() => {
      const appset = async () => {
        const res = await fetch("https://fakestoreapi.com/products");
        const data:ProductSet[] = await res.json();
  
        const categoryCount: Record<string, number> = {};
        data.forEach((item) => {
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
      <h2 className="text-xl font-bold mb-4">Skill Slope Chart</h2>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis domain={[0, 100]} />
          <Tooltip />
          
          {/* slope-like area */}
          <Area
            type="monotone"
            dataKey="value"
            stroke="#0088FE"
            fill="url(#colorSlope)"
            strokeWidth={3}
          />

          {/* gradient for water-like effect */}
          <defs>
            <linearGradient id="colorSlope" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0088FE" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#0088FE" stopOpacity={0}/>
            </linearGradient>
          </defs>
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Skillslope;
