import { useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { useAuthContext } from "../context/AuthContext";
import profileImg from "../assets/profile.png";
import { useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser } = useAuthContext();
  const [showMenu, setShowMenu] = useState(false);
  return (
    <div
      className="flex justify-around items-end w-[80%] m-auto border-b-1 pb-3 border-b-[#D8D8D9] text-[#1F2937]"
      dir="rtl"
    >
      {/* logo */}
      <div
        className="flex justify-center items-end gap-2 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <img src={logo} alt="logo" className="w-16" />
        <span className="font-bold text-3xl text-[#1F2A5B] uppercase mb-0.5">
          VITAL CARE
        </span>
      </div>
      {/* links */}
      <div className="flex list-none gap-6 text-lg">
        <li
          className={` ${
            location.pathname === "/" && "border-b-2 border-b-blue-500"
          } pb-2 cursor-pointer`}
          onClick={() => navigate("/")}
        >
          الرئيسية
        </li>
        <li
          className={`pb-2 ${
            location.pathname === "/doctors" && "border-b-2 border-b-blue-500"
          } cursor-pointer`}
          onClick={() => navigate("/doctors")}
        >
          الأطباء
        </li>
        <li
          className={`pb-2  ${
            location.pathname === "/about" && "border-b-2 border-b-blue-500"
          } cursor-pointer`}
          onClick={() => navigate("/about")}
        >
          من نحن
        </li>
        <li
          className={`pb-2 cursor-pointer ${
            location.pathname === "/contact" && "border-b-2 border-b-blue-500"
          }`}
          onClick={() => navigate("/contact")}
        >
          التواصل
        </li>
        <button className="pb-2 border-1 border-[#1F2937] px-6 py-1 rounded-3xl text-sm cursor-pointer" onClick={()=> navigate("/admin/login")}>
          التحكم
        </button>
      </div>
      {/* account details */}
      <div>
        {currentUser ? (
          <div
            className="relative"
            onMouseEnter={() => setShowMenu(true)}
            onMouseLeave={() => setShowMenu(false)}
          >
            <img
              src={profileImg}
              alt="profileimg"
              className="w-[50px] h-[50px] rounded-full object-cover cursor-pointer"
              onClick={() => navigate("/my-profile")}
            />
            {showMenu ? (
              <div
                className="absolute top-12 border-1 border-[#d8d8d9] p-2 rounded-sm  bg-white flex flex-col gap-2"
                onMouseEnter={() => setShowMenu(true)}
                onMouseLeave={() => setShowMenu(false)}
              >
                <span
                  className="hover:bg-gray-200 p-1 cursor-pointer rounded-sm pl-10"
                  onClick={() => navigate("/my-profile")}
                >
                  الحساب
                </span>
                <span
                  className="hover:bg-gray-200 p-1 cursor-pointer rounded-sm pl-10"
                  onClick={() => navigate("/my-appointments")}
                >
                  الحجوزات
                </span>
              </div>
            ) : null}
          </div>
        ) : (
          <button
            className="bg-blue-500 px-6 py-2 rounded-4xl text-white cursor-pointer"
            onClick={() => navigate("/login")}
          >
            إنشاء حساب
          </button>
        )}
        {/* if the user is logged in the button will be changed to the user profile and a down arrow for options menu */}
      </div>
    </div>
  );
};

export default Navbar;
