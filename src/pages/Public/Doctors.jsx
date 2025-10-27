import { GoDotFill } from "react-icons/go";
import { useDoctorsContext } from "../../context/DoctorsContext";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Doctors = () => {
  const navigate = useNavigate();
  const { fetchDoctors } = useDoctorsContext();
  const [doctors, setDoctors] = useState([])

  useEffect(() => {
    const getData = async () => {
      const data = await fetchDoctors();
      setDoctors(data)
    };
    getData()
  }, []);

  const handleDoctorClick = (id) => {
    navigate(`/doctors/${id}`);
  };

  return (
    <div>
      <p className="text-center text-black/50 mt-2">
        أختر دكتورك حسب اللي بتشكي منه
      </p>
      <div className="w-[80%] m-auto mt-8 flex gap-10" dir="rtl">
        <div className="w-[550px] flex flex-col gap-2 cursor-pointer">
          <div className="p-2 border-1 border-[#B4B4B4] rounded-lg text-[#4B5563]">
            القلب
          </div>
          <div className="p-2 border-1 border-[#B4B4B4] rounded-lg text-[#4B5563] bg-[#C9D8FF]">
            الأعصاب
          </div>
          <div className="p-2 border-1 border-[#B4B4B4] rounded-lg text-[#4B5563]">
            الأطفال
          </div>
          <div className="p-2 border-1 border-[#B4B4B4] rounded-lg text-[#4B5563]">
            النساء
          </div>
          <div className="p-2 border-1 border-[#B4B4B4] rounded-lg text-[#4B5563]">
            العيون
          </div>
          <div className="p-2 border-1 border-[#B4B4B4] rounded-lg text-[#4B5563]">
            العظام
          </div>
          <div className="p-2 border-1 border-[#B4B4B4] rounded-lg text-[#4B5563]">
            الأسنان
          </div>
          <div className="p-2 border-1 border-[#B4B4B4] rounded-lg text-[#4B5563]">
            العلاج الطبيعي
          </div>
        </div>
        <div className="grid grid-cols-4 gap-4 bg-white p-5 rounded-lg">
          {doctors.map((d, i) => (
            <div
              key={i}
              className="border-1 border-[#D1DDFF] rounded-lg cursor-pointer hover:translate-y-[-10px] transition-all"
              onClick={() => handleDoctorClick(d.id)}
            >
              {/* pic */}
              <div className="w-full bg-[#EAEFFF] flex justify-center items-end h-[70%] p-2 pb-0">
                <img src={d.imageUrl} alt={d.name} />
              </div>
              {/* info */}
              <div className="w-full p-4 flex justify-center items-start gap-2 flex-col">
                <div className="flex justify-center items-center gap-2 text-green-600">
                  <GoDotFill />
                  <span>Available</span>
                </div>
                <span className="text-xl font-medium">{d.name}</span>
                <span className="capitalize font-medium text-black/50">
                  {d.speciality}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
