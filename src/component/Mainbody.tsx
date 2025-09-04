import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import type { ProductSet } from "../Data/Product";

interface Mainbodyprops{
  adds:ProductSet[]
}
function Mainbody({adds}:Mainbodyprops) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen px-2 py-6">
      {/* Small screen menu toggle */}
      <div className="sm:hidden">
      <div  className="p-2  rounded-md fixed top-4 left-1 z-999 text-white">
        <button
          onClick={() => setOpen(!open)}
          className="p-2 bg-[#3f3d3d] rounded-sm"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
        </div>
      <div className="flex flex-row">
        {/* Sidebar */}
        <div
          className={`${
            open
              ? "absolute top-0 left-0 z-50 h-full w-64 bg-[#3f3d3d] shadow-lg"
              : "hidden"
          } md:relative md:block md:w-64`}
        >
          <Sidebar adds={adds} />
        </div>

        <div className="flex-1">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Mainbody;
