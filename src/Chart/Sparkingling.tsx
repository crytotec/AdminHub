import { useEffect, useState } from "react"
import { Line, LineChart, ResponsiveContainer } from "recharts";
import type { Spark } from "../Data/Sparking";
import type { ProductSet } from "../Data/Product";


function Sparkingling() {

    const [data, Setdata]=useState<Spark[]>([]);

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

      Setdata(chartData);
    };

    appset();
  }, []);

    return(
        <div className="w-full h-[40px] md:h-[80px]">
            <ResponsiveContainer width='100%' height={20}>
            <LineChart data={data}>
                <Line type='monotone' stroke="#000" strokeWidth={2} dataKey='value' dot={false}/>
            </LineChart>
            </ResponsiveContainer>
        </div>
    )
}
export default Sparkingling