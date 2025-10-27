import { useNavigate } from "react-router-dom";
import profileImg from "../../assets/profile.png";
import { useAuthContext } from "../../context/AuthContext";

const UserProfile = () => {
  const {currentUser, logout} = useAuthContext();
  const navigate = useNavigate()

  const LogoutUser = async()=> {
    try{
      await logout()
    }catch(err){
      console.log(err.message)
    }finally{
      navigate("/")
    }
  }

  return (
    <div className="w-[80%] m-auto mt-10 text-[#4B5563]" dir="rtl">
      <div className="w-[50%] flex flex-col gap-8">
        <img src={profileImg} className="w-[200px] h-[200px]" alt="" />
        <h1 className="capitalize text-4xl font-bold text-[#1F2937]">
          {currentUser.name}
        </h1>
        <hr />
        <div>
          <h3 className="text-xl underline mb-5">معلومات التواصل</h3>
          <div className="flex gap-4">
            <span className="font-semibold">البريد الإلكتروني: </span>
            <span>{currentUser.email}</span>
          </div>
          <div className="flex gap-4">
            <span className="font-semibold">رقم الهاتف: </span>
            <span>{currentUser.phone}</span>
          </div>
        </div>
        <button className="border-1 border-[#5F6FFF] rounded-3xl px-12 py-2 w-fit hover:bg-[#5f6fff] hover:text-white transition-all cursor-pointer">
          تعديل
        </button>
        <button onClick={LogoutUser} className="bg-[#5f6fff] rounded-3xl px-12 text-white py-2 w-fit hover:bg-red-600 transition-all duration-500 cursor-pointer">
          تسجيل خروج
        </button>
      </div>
    </div>
  );
};

export default UserProfile;
