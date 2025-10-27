import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/firebase";

const AdminLogin = () => {
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const {currentUser} = useAuthContext()

  // change the state values according to the form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true)
      if(loginForm.email !== "admin101@gmail.com"){
        console.log('invalid credentials')
        return;
      }
      await signInWithEmailAndPassword(auth, loginForm.email, loginForm.password)
      navigate("/admin")
    } catch {
      alert("error loggin you in check if something is wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      dir="rtl"
      className="border-1 border-[#D8D8D9] p-6 rounded-lg mt-20
    flex-col gap-5 text-[#4B5563] w-[40%] m-auto shadow-2xl shadow-blue-300"
    >
      <h3 className="font-bold text-3xl mb-5">تسجيل دخول</h3>
      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        <label>البريد الإلكتروني</label>
        <input
          type="email"
          name="email"
          onChange={handleChange}
          className="border-1 rounded-lg p-2 border-[#D8D8D9] outline-0"
        />
        <label>كلمة المرور</label>
        <input
          type="password"
          onChange={handleChange}
          name="password"
          className="border-1 rounded-lg p-2 border-[#D8D8D9] outline-0"
        />
        <button
          className="bg-blue-500 py-2 rounded-lg text-white cursor-pointer hover:bg-blue-600"
          type="submit"
        >
          {loading ? "جار تسجيلك" : "تسجيل الدخول"}
        </button>
      </form>
      <p className="mt-5">
        ليس لديك حساب؟
        <span
          className="text-blue-500 underline cursor-pointer"
          onClick={() => setHaveAccount(false)}
        >
          إنشاءحساب
        </span>
      </p>
    </div>
  );
};

export default AdminLogin;
