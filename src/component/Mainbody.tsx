import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import type { ProductSet } from "../Data/Product";

interface Mainbodyprops {
  adds: ProductSet[];
}

function Mainbody({ adds }: Mainbodyprops) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen px-2 py-6">
      {/* Small screen menu toggle */}
      <div className="sm:hidden">
        <div className="p-2 rounded-md fixed top-4 left-1 z-[1000] text-white">
          <button
            onClick={() => setOpen(!open)}
            className="p-2 bg-[#3f3d3d] rounded-sm"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      <div className="flex flex-row">
        {/* Sidebar + Overlay */}
        {open && (
          <div
            className="fixed inset-0 bg-black/40 z-40 md:hidden"
            onClick={() => setOpen(false)} // clicking overlay closes sidebar
          >
            <div
              className="absolute top-0 left-0 h-full w-64 bg-[#3f3d3d] shadow-lg"
              onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside sidebar
            >
              <Sidebar adds={adds} closeSidebar={() => setOpen(false)} />

            </div>
          </div>
        )}

        {/* Desktop Sidebar */}
        <div className="hidden md:block md:w-64 bg-[#3f3d3d]">
          <Sidebar adds={adds} />
        </div>

        {/* Page Content */}
        <div className="flex-1">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Mainbody;
