import { useState } from "react";
import { useAuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Register = ({ setHaveAccount }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const { registerUser } = useAuthContext();
  const [loader, setLoader] = useState(false);
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoader(true);
      const { email, password, ...extradata } = formData;
      await registerUser(email, password, extradata);
    } catch (err) {
      console.log(err.message);
      alert('failed to register the user')
    } finally {
      setLoader(false);
      navigate('/my-profile')
    }
    console.log(formData)
  };

  return (
    <div
      dir="rtl"
      className="border-1 border-[#D8D8D9] p-6 rounded-lg mt-20
    flex-col gap-5 text-[#4B5563] w-[40%] m-auto shadow-2xl shadow-blue-300"
    >
      <h3 className="font-bold text-3xl mb-5">إنشاء الحساب</h3>
      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        <label>الاسم</label>
        <input
          type="text"
          className="border-1 rounded-lg p-2 border-[#D8D8D9] outline-0"
          name="name"
          onChange={handleChange}
          required
        />
        <label>البريد الإلكتروني</label>
        <input
          type="email"
          className="border-1 rounded-lg p-2 border-[#D8D8D9] outline-0"
          name="email"
          onChange={handleChange}
          required
        />
        <label>رقم الهاتف</label>
        <input
          type="number"
          onChange={handleChange}
          required
          name="phone"
          className="border-1 rounded-lg p-2 border-[#D8D8D9] outline-0"
        />
        <label>كلمة المرور</label>
        <input
          type="password"
          onChange={handleChange}
          required
          name="password"
          className="border-1 rounded-lg p-2 border-[#D8D8D9] outline-0"
        />
        <button
          className="bg-blue-500 py-2 rounded-lg text-white cursor-pointer hover:bg-blue-600"
          type="submit"
        >
          {loader ? "جار التحميل" : "إنشاء الحساب"}
        </button>
      </form>
      <p className="mt-5">
        لديك حساب بالفعل؟
        <span
          className="text-blue-500 underline cursor-pointer"
          onClick={() => setHaveAccount(true)}
        >
          تسجيل دخول
        </span>
      </p>
    </div>
  );
};

export default Register;
