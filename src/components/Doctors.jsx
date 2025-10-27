import { GoDotFill } from "react-icons/go";
import { useDoctorsContext } from "../context/DoctorsContext";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Doctors = () => {
  const navigate = useNavigate()

  const {doctors, fetchDoctors} = useDoctorsContext();
  useEffect(()=> {
    fetchDoctors()
  }, []);

  const handleDoctorClick = (id)=> {
    navigate(`/doctors/${id}`)
  }
  return (
    <div className="w-[80%] m-auto flex flex-col justify-center items-center gap-10 pb-20 text-[#1F2937]">
      <h1 className="font-['Mada'] text-4xl font-bold">أفضل أطبائنا</h1>
      <p className="text-md text-black/70">أختر الطبيب المناسب لك و تفقد جدول الحجوزات الخاص به</p>
      <div>
        <div className="grid grid-cols-5 grid-rows-1 gap-4">
          {doctors.map((d, i) => (
            <div key={i} className="border-1 border-[#D1DDFF] rounded-lg cursor-pointer hover:translate-y-[-10px] transition-all"
              onClick={()=> handleDoctorClick(d.id)}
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
                <span className="capitalize font-medium text-black/50">{d.speciality}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
        <button className="px-12 py-3 bg-[#dbdeea] rounded-3xl text-sm text-[#4B5563] cursor-pointer hover:shadow-sm">المذيد</button>
    </div>
  );
};

export default Doctors;
