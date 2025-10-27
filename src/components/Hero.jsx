import user1 from "../assets/user1.jpg";
import user2 from "../assets/user2.jpg";
import user3 from "../assets/user3.jpg";
import doctors from "../assets/doctors.png";
import { FaArrowLeftLong } from "react-icons/fa6";

const Hero = () => {
  const users = [user1, user2, user3];
  return (
    <div
      className="w-[80%] m-auto bg-blue-500 rounded-2xl flex items-center justify-center text-white h-[60vh] mt-5"
      dir="rtl"
    >
      <div className="w-[40%] flex flex-col gap-4">
        {/* content */}
        <h1 className="text-4xl font-bold font-['Mada']">إحجز الكشف دلوقتي مع أفضل دكاترة</h1>
        {/* testimonial */}
        <div className="flex items-start justify-center flex-col gap-2">
          <div className="flex">
            {users.map((u, i) => (
              <img
                src={u}
                key={i}
                className="w-10 h-10 rounded-full object-cover border-1 border-white shadow-lg"
                alt=""
              />
            ))}
          </div>
          <p className="text-lg">
            تصفح قائمة الأطباء الأفضل في مجالاتهم و احجز المعاد المناسب لك
          </p>
        </div>
        <button className="bg-white cursor-pointer hover:gap-6 transition-all rounded-3xl px-12 py-3 font-bold text-black/80 flex justify-center items-center gap-4 w-fit h-fit">
            <span>إحجز الأن</span>
            <FaArrowLeftLong />
        </button>
      </div>
      <div className="w-full h-full md:w-1/2 flex justify-center items-center p-4">
        <img
          src={doctors}
          className="w-full h-auto rounded-xl object-cover shadow-xl"
        />
      </div>
    </div>
  );
};

export default Hero;
