import { useEffect, useState } from "react";
import { useAuthContext } from "../../context/AuthContext";
import { useBookingsContext } from "../../context/BookingContext";

const UserBookings = () => {
  const { currentUser } = useAuthContext();
  const { getUserBookings } = useBookingsContext();
  const [appointments, setAppointments] = useState([])



  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const appointments = await getUserBookings(currentUser.id)
        setAppointments(appointments)
      } catch (err) {
        console.log(err.message);
      }
    };
    fetchAppointments()
  }, []);

  return (
    <div className="w-[80%] m-auto mt-30 text-[#4B5563]" dir="rtl">
      <h1 className="font-bold text-3xl border-b-1 pb-4 border-[#D8D8D9]">
        الحجوزات
      </h1>
      {appointments.map((booking, i) => (
        <div className="flex gap-4 items-center m-4 border-b-1 border-[#d8d8d9] pb-4 relative" key={i}>
          <div className="bg-[#EAEFFF] w-40 h-60">
            <img src={booking.imageUrl} alt="" />
          </div>
          <div className="flex flex-col">
            <b>{booking.name}</b>
            <span className="mb-3">{booking.speciality}</span>

            <b>التاريخ و الوقت:</b>
            <span>{booking.day} | {booking.time}</span>
          </div>
          <button className="py-2 px-12 border-1 border-[#d8d8d9] cursor-pointer hover:bg-red-500 transition-all duration-150 hover:text-white rounded-lg absolute bottom-4 left-4">
            إلغاء
          </button>
          <button className="py-2 px-12 border-1 border-[#d8d8d9] cursor-pointer hover:bg-sky-600 transition-all duration-150 hover:text-white rounded-lg absolute bottom-16 left-4">
            دفع
          </button>
        </div>
      ))}
    </div>
  );
};

export default UserBookings;
