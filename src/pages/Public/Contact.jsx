const Contact = () => {
  return (
    <div className="w-[80%] mt-10 m-auto mb-40 text-center" dir="rtl">
      <h1 className="text-4xl text-[#1F2937]">
        تواصل <span className="font-bold">معنا</span>
      </h1>

      <div className="flex gap-10 mt-10 justify-center items-center">
        {/* Contact Information - Left Side */}

        <div className="flex text-start gap-3 flex-col">
          {/* Address */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              العنوان
            </h3>
            <p className="text-gray-600">
              شارع الملك فهد، الرياض
              <br />
              المملكة العربية السعودية
            </p>
          </div>

          {/* Telephone */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">هاتف</h3>
            <p className="text-gray-600">+966 11 123 4567</p>
          </div>

          {/* Email */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              البريد الإلكتروني
            </h3>
            <p className="text-gray-600">info@vitalcare.com</p>
          </div>

          {/* Jobs Button */}
          <div className="pt-4">
            <button className="bg-blue-500 px-6 py-2 rounded-4xl w-fit mt-5 m-auto text-white cursor-pointer">
              استكشف فرص العمل للأطباء
            </button>
          </div>
        </div>
        <div>
          <img
            src="https://images.unsplash.com/photo-1551076805-e1869033e561?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            alt="عيادة فيتال كير"
            className="w-full h-64 object-cover rounded-lg shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default Contact;
