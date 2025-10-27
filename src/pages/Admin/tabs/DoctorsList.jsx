import { GoDotFill } from "react-icons/go";
import { useEffect, useState } from "react";
import { useDoctorsContext } from "../../../context/DoctorsContext";

const DoctorsList = () => {
  const { fetchDoctors} = useDoctorsContext();
  const [doctors, setDoctors] = useState([])

  useEffect(()=> {
    async function getData(){
      const data = await fetchDoctors();
      setDoctors(data)
    }
    getData()
  }, []);


  return (
    <div className="text-[#1F2937]">
        <h3 className="font-bold text-2xl mb-5">All Doctors</h3>
    <div className="grid grid-cols-4 gap-4 bg-white p-5 rounded-lg w-[85%]">
      {doctors.map((d, i) => (
        <div
          key={i}
          className="border-1 border-[#D1DDFF] rounded-lg cursor-pointer hover:translate-y-[-10px] transition-all"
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
  );
};
export default DoctorsList;
