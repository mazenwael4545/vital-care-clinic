import { FaUserDoctor, FaWallet } from "react-icons/fa6";
import { MdOutlineSick } from "react-icons/md";

const DataRead = () => {
  const {getAllBookings} = useBookingsContext();
  const {fetchDoctors} = useDoctorsContext();
  const {getAllUsers} = useAuthContext()
  const [bookings, setBookings] = useState([])
  const [doctors, setDoctors] = useState(0);
  const [users, setUsers] = useState(0)

  useEffect(()=> {
    async function getData(){
      const doctorsnumber = await fetchDoctors()
      const data = await getAllBookings();
      const usersNumber = await getAllUsers();
      setBookings(data)
      setDoctors(doctorsnumber.length)
      setUsers(usersNumber.length)
    }
    getData()

  }, [])
  return (
    <div>
      <div className="flex gap-4 w-[50%]">
        <div className="flex items-center gap-4 bg-white w-fit p-4 rounded-lg">
          <div className="px-3 py-3 rounded-sm bg-[#f2f2ff] flex justify-center items-center">
            <FaUserDoctor className="text-4xl" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-xl ">{doctors}</span>
            <span className="text-[#a6a6a6]">doctors</span>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-white w-fit p-4 rounded-lg">
          <div className="px-3 py-3 rounded-sm bg-[#f2f2ff] flex justify-center items-center">
            <FaWallet className="text-4xl" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-xl ">{bookings.length}</span>
            <span className="text-[#a6a6a6]">appointments</span>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-white w-fit p-4 rounded-lg">
          <div className="px-3 py-3 rounded-sm bg-[#f2f2ff] flex justify-center items-center">
            <MdOutlineSick className="text-4xl" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-xl ">{users}</span>
            <span className="text-[#a6a6a6]">patients</span>
          </div>
        </div>
      </div>
      <div className="bg-white w-[95%] pt-5 mt-5 rounded-lg">
        <h1 className="font-bold text-2xl ml-4 border-b-1 border-[#d8d8d9] pb-2">
          Appointments
        </h1>
        {bookings.map((booking, i) => (
          <div className="flex gap-4 items-center m-4 border-b-1 border-[#d8d8d9] pb-4 relative" key={i}>
            <div className="bg-[#EAEFFF] w-20 rounded-lg h-40">
              <img src={booking.imageUrl} className="w-20 h-40 object-cover" />
            </div>
            <div className="flex flex-col">
              <b>{booking.name}</b>
              <span className="mb-3">{booking.speciality}</span>
              <b>date & time:</b>
              <span>{booking.day} | {booking.time}</span>
            </div>
            <button className="py-2 px-12 border-1 border-[#d8d8d9] cursor-pointer hover:bg-red-600 transition-all duration-150 hover:text-white rounded-lg absolute bottom-16 right-4">
              cancel
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DataRead;
import React, { useEffect, useState } from "react";import { useBookingsContext } from "../../../context/BookingContext";
import { useDoctorsContext } from "../../../context/DoctorsContext";
import { useAuthContext } from "../../../context/AuthContext";

