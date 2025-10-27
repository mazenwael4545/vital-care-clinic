import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { db } from "../../services/firebase";
import { useAuthContext } from "../../context/AuthContext";
import { useBookingsContext } from "../../context/BookingContext";

const DoctorDetails = () => {
  const { id } = useParams();
  const { currentUser } = useAuthContext();
  const { createBooking } = useBookingsContext();
  const [doctor, setDoctor] = useState({});
  const [loading, setLoading] = useState(false);
  const [dayAndTime, setDayAndTime] = useState({
    day: "",
    time: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        setLoading(true);
        const docRef = doc(db, "doctors", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setDoctor(docSnap.data());
        } else {
          console.log("can't fetch the doctor");
        }
      } catch (err) {
        console.log(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctor();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDayAndTime((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (currentUser) {
        await createBooking(
          currentUser.id,
          id,
          dayAndTime.day,
          dayAndTime.time
        );
      }else{
        navigate('/login')
        alert('you have to sign in first')
      }
    } catch (err) {
      console.log(err.message);
    } finally {
      navigate("/my-appointments");
    }
  };

  return (
    <div className=" mt-10 w-[80%] m-auto text-[#1F2937]">
      {loading ? (
        <span>loading...</span>
      ) : (
        <div>
          <div className="flex gap-4">
            <div className="w-[300px] h-[300px] rounded-lg bg-blue-700 overflow-clip">
              <img src={doctor.imageUrl} className=" object-cover" />
            </div>
            <div className="p-4 border-1 border-[#d8d8d9] rounded-lg flex flex-col gap-4 w-[calc(100%-300px)]">
              <h1 className="text-3xl font-bold">{doctor.name}</h1>
              <div className="flex gap-3 items-center">
                <span>{doctor.speciality}</span>
                <span className="px-2 py-0.5 rounded-2xl border-1 border-[#d8d8d9]">
                  {doctor.experience} Exprience
                </span>
              </div>
              <b>About:</b>
              <span>{doctor.about}</span>
              <div className="flex gap-2">
                <b>Appointment fees:</b>
                <span>{doctor.fees}$</span>
              </div>
            </div>
          </div>
          <form className="mt-10 flex gap-4 ml-10" onSubmit={handleSubmit}>
            <h1 className="text-2xl font-bold">Choose you suitable time:-</h1>
            <select
              name="day"
              id="day"
              className="px-4 py-0.5 border-1 border-[#d8d8d9] rounded-2xl outline-none cursor-pointer"
              onChange={handleChange}
              required
            >
              <option value="">select a day</option>
              <option value="sunday">Sunday</option>
              <option value="monday">Monday</option>
              <option value="tuesday">Tuesday</option>
              <option value="wednesday">Wednesday</option>
              <option value="thursday">Thursday</option>
            </select>
            <select
              name="time"
              id="time"
              className="px-4 py-0.5 border-1 border-[#d8d8d9] rounded-2xl outline-none cursor-pointer"
              onChange={handleChange}
              required
            >
              <option value="">select time</option>
              <option value="10:00">10:00</option>
              <option value="11:00">11:00</option>
              <option value="12:00">12:00</option>
              <option value="1:00">1:00</option>
              <option value="2:00">2:00</option>
            </select>
            <button
              className={`px-12 py-2 ${
                dayAndTime.day && dayAndTime.time
                  ? "bg-blue-500 text-white cursor-pointer"
                  : "bg-gray-400 cursor-no-drop"
              } rounded-3xl`}
              type="submit"
            >
              Book the Appointment
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default DoctorDetails;
