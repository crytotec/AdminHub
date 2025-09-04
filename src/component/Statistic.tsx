import DChart from '../Chart/DChart'
import StatisticsFlow from '../Chart/StatisticsFlow'
import Skillslope from '../Chart/Skillslope'
import MyCalendar from '../Calender/MyCalender'
function Statistic (){
   return(
    <div className="bg-[#e6dfdf]  mt-10 w-full p-6">
        <div className="grid min-h-screen  grid-cols-1 lg:grid-cols-2  gap-4">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 w-auto h-auto">
             <div className="border-2 flex flex-col p-4  justify-center items-center border-gray-200 shadow-md rounded-md w-full h-[200px] bg-white">
                    <h1 className="text-[20px] md:text-[30px] font-bold">Customer</h1>
                    <h3>$36,500</h3>
                    <h3 className="text-gray-500 text-md">Total customers this month</h3>
                 </div>
             <div className="border-2 flex flex-col p-4  justify-center items-center border-gray-200 shadow-md rounded-md w-full h-[200px] bg-white">
                    <h1 className="text-[20px] md:text-[30px] font-bold">Customer</h1>
                    <h3>$36,500</h3>
                    <h3 className="text-gray-500 text-md">Total customers this month</h3>
                 </div>
            <div className="border-2 flex flex-col p-4  col-span-2 lg:col-span-1   justify-center items-center border-gray-200 shadow-md rounded-md w-full h-[200px] bg-white">
                    <h1 className="text-[30px] font-bold">Customer</h1>
                    <h3>$36,500</h3>
                    <h3 className="text-gray-500 text-md">Total customers this month</h3>
                 </div>
               <div className="grid col-span-2 md:col-span-2 lg:col-span-3 gap-4 grid-cols-1 lg:grid-cols-1">
              <div className="border-2 p-3 border-gray-200 shadow-md rounded-md w-full h-[400px] bg-white flex">
             <Skillslope />
           </div>
           <div className="border-2 p-3 border-gray-200 shadow-md rounded-md w-full h-[400px] bg-white flex">
            <MyCalendar />
           </div>
           </div>

            </div>

            <div className="flex flex-col  gap-6">
            <div className="border-2 flex-1 border-gray-200 p-6 shadow-md rounded-md w-auto h-[300px] bg-white">
                 <h1 className="text-[30px] font-bold">Top Products Sales</h1>
                    <DChart/>
             </div>
            <div className="border-2 flex-1 border-gray-200 p-6 shadow-md rounded-md w-full  h-[200px] md:h-[300px] bg-white">
                 <h1 className="text-[30px] font-bold">Traffic Source</h1>
                    <StatisticsFlow />             
                    </div>
            </div>
        </div>
    
    </div>
   )
}
export default Statistic