import { FcStatistics } from "react-icons/fc";
import logo from "../../assets/logo.png";
import { useState } from "react";
import { MdControlPoint, MdOutlineSick } from "react-icons/md";
import { FiUsers } from "react-icons/fi";
import DataRead from "./tabs/DataRead";
import AddDoctor from "./tabs/AddDoctor";
import { useNavigate } from "react-router-dom";
import DoctorsList from "./tabs/DoctorsList";
import { useAuthContext } from "../../context/AuthContext";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState(0);
  const navigate = useNavigate();
  const {logout} = useAuthContext()

  const tabs = [
    {
      label: "Dashboard",
      icon: <FcStatistics />,
      component: <DataRead />,
    },
    {
      label: "Add Doctor",
      icon: <MdControlPoint />,
      component: <AddDoctor />,
    },
    {
      label: "Doctors list",
      icon: <FiUsers />,
      component: <DoctorsList />,
    },
  ];

  const handleLogout = async()=> {
    await logout()
  }

  return (
    <div className="text-[#1F2937]">
      {/* navbar */}
      <div className="flex justify-between items-center px-3 py-1 border-b-1 border-[#d8d8d9]">
        <div
          className="flex justify-center items-end gap-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img src={logo} alt="logo" className="w-12" />
          <span className="font-bold text-2xl text-[#1F2A5B] uppercase mb-0.5">
            VITAL CARE
          </span>
          <button className="pb-2 border-1 border-[#d8d8d9] text-[#1F2937] px-6 py-1 rounded-3xl text-sm cursor-pointer">
            التحكم
          </button>
        </div>
        <button className="bg-blue-500 text-white px-8 py-1 rounded-lg cursor-pointer hover:translate-y-[-10px] transition-all duration-250" onClick={handleLogout}>
          Logout
        </button>
      </div>
      <div className="flex">
        {/* sidbar */}
        <div className="w-[18%] pt-4 border-r-1 border-[#d8d8d9] flex flex-col h-[calc(100vh-57px)]">
          {tabs.map((tab, index) => (
            <button
              key={index}
              className={`flex gap-2 items-center py-3 px-4 w-f cursor-pointer ${
                activeTab === index
                  ? "bg-[#F2F3FF] border-r-4 border-blue-500"
                  : null
              }`}
              onClick={() => setActiveTab(index)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
        {/* tab component */}
        <div className="bg-[#f2f3ff] w-[82%] pl-10 pt-10">
          {tabs[activeTab].component}
        </div>
      </div>
    </div>
  );
};



export default Dashboard;
