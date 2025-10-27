import fakeDoc from "../assets/doctors/fake-doc.png"

const CAT = () => {
  return (
    <div dir="rtl" className="w-[80%] m-auto bg-blue-500 rounded-2xl flex items-center justify-center text-white h-[40vh] mb-20">
        <div className="flex flex-col justify-center items-start gap-4">
            <h1 className="text-3xl font-bold">أحجز الكشوفات الآن مع 50+ دكتور</h1>
            <button className="bg-white px-6 py-2 rounded-4xl text-[#1F2937] cursor-pointer">إنشاء حساب</button>
        </div>
        <div>
            <img src={fakeDoc} alt="" className="mb-20" />
        </div>
    </div>
  )
}

export default CAT
