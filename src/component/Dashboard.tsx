import { Pictures } from "../Data/Picture";
import Sparkingling from "../Chart/Sparkingling";
import DChart from '../Chart/DChart'

function Dashboard() {
  return (
    <div className="w-full min-h-screen p-2 ">
      <div className="flex flex-col">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-center p-2 gap-2">
          <h1 className="text-lg md:text-xl font-bold">Dashboard</h1>
          <form className="w-full md:w-auto">
            <input
              type="text"
              placeholder="Search"
              className="bg-white p-2 w-full md:w-[400px] rounded-md"
            />
          </form>
        </div>

        {/* Stats cards */}
        <div className="flex flex-wrap p-1 justify-between gap-2">
          <div className="bg-[#98bb98] flex-1 min-w-[100px] h-[100px] md:h-[200px] rounded">
            <div className="flex flex-col justify-center  gap-2 p-2 md:p-10 items-center">
              <h3 className="text-white">Balance</h3>
              <h1 className="md:text-2xl text-white whitespace-nowrap font-bold">$ 10,56780</h1>
            <Sparkingling/>
            </div>
          </div>
          <div className="bg-[#807c68] flex-1 min-w-[100px] h-[100px] md:h-[200px] rounded">
           <div className="flex flex-col justify-center  gap-2 p-2 md:p-10 items-center">
              <h3 className="text-white">Sales</h3>
              <h1 className="md:text-2xl whitespace-nowrap text-white font-bold">$ 10,56780</h1>
            <Sparkingling/>
            </div>         
             </div>
          <div className="bg-[#8282a5] flex-1 min-w-[100px] h-[100px] md:h-[200px] rounded">
           <div className="flex flex-col justify-center  gap-2 p-2  md:p-10 items-center">
              <h1 className="text-md font-bold text-white">Upgrade</h1>
              <p className="text-center text-[6px] md:text-[10px] lg:text-[20px]">Get More Information and Opportunity</p>
              <div className="bg-[#0000ff] md:flex justify-center flex-2 items-center border-0 rounded-md p-2 ">
                <p className="md:text-[15px] text-[10px]">Go Pro</p>
              </div>
            </div>
          </div>
        </div>

        {/* Monthly profit & pictures */}
        <div className="p-2 md:p-4 flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="font-bold text-dark text-sm md:text-base">Monthly profit</h1>
            <h3 className="text-xs md:text-sm">Total profit Growth of 26%</h3>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            {/* Left chart */}
            <div className="bg-white shadow-md flex-1 h-[150px] md:h-[300px]">
             <DChart/>
            </div>

            {/* Right pictures list */}
            <div className="flex flex-col p-2 flex-1 overflow-y-auto max-h-[300px] md:h-auto">
              {Pictures.slice(0, 6).map((index, items) => (
                <div
                  className="flex w-full justify-between items-center p-2 gap-2 rounded-md bg-gray-200 mb-2"
                  key={items}
                >
                  <div className="flex items-center gap-2">
                    <img
                      src={index.src}
                      alt={index.alt}
                      className="rounded-2xl w-6 h-6 md:w-10 md:h-10"
                    />
                    <div className="flex flex-col">
                      <h3 className="text-black text-xs md:text-sm font-bold">
                        {index.names}
                      </h3>
                      <h4 className="text-black text-[10px] md:text-xs">
                        {index.date.toDateString()}
                      </h4>
                    </div>
                  </div>
                  <h3 className="whitespace-nowrap text-xs md:text-sm">{`$ ${index.Order}`}</h3>
                </div>
              ))}
            </div>
          </div>

          {/* Last Orders */}
          <div className="w-full flex flex-col gap-2">
            <h1 className="text-sm md:text-xl">Last Orders</h1>
            <div className="border-2 rounded-md p-2 flex items-center w-full md:w-[200px] h-[40px] text-[10px] md:text-[15px]">
              <h5 className="whitespace-normal">Data update Every 3 hours</h5>
            </div>
            {Pictures.slice(0, 5).map((index, items) => (
              <div
                className="flex w-full justify-between items-center gap-2 rounded-md bg-gray-200 p-2 mb-2"
                key={items}
              >
                <div className="flex items-center gap-2">
                  <img
                    src={index.src}
                    alt={index.alt}
                    className="rounded-2xl w-6 h-6 md:w-10 md:h-10"
                  />
                  <div className="flex flex-col">
                    <h3 className="text-black text-xs md:text-base">{index.names}</h3>
                    <h4 className="text-black text-[10px] md:text-sm">{index.date.toDateString()}</h4>
                  </div>
                </div>
                <h3 className="text-xs md:text-base whitespace-nowrap">{`$ ${index.Order}`}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
export default Dashboard;
