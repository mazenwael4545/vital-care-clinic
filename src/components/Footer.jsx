const Footer = () => {
  return (
    <footer className="text-gray-900 bg-white py-12 px-4 md:px-8" dir="rtl">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          
          {/* Brand Section */}
          <div className="md:w-1/3">
            <h2 className="text-2xl font-bold mb-4">VITAL CARE</h2>
            <p className="text-gray-900 leading-relaxed text-justify">
              لوريم إيبسوم هو ببساطة نص شكلي يستخدم في صناعة الطباعة والتنضيد. كان لوريم إيبسوم النص القياسي في الصناعة منذ القرن الخامس عشر الميلادي، عندما أخذت طابعة غير معروفة لوحًا من النوع وخلطته لصنع كتاب عينة من النوع.
            </p>
          </div>
          
          {/* Company Links Section */}
          <div className="md:w-1/3">
            <h3 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">الشركة</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-3">
                <div className="flex justify-between">
                  <span className="text-gray-900">الرئيسية</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-900">من نحن</span>
                </div>
                <div>
                  <span className="text-gray-900">اتصل بنا</span>
                </div>
                <div>
                  <span className="text-gray-900">سياسة الخصوصية</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Section */}
          <div className="md:w-1/3">
            <h3 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">تواصل معنا</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7 2a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2H7zm3 14a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
                <span>+1-212-456-7890</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <span>vitalcare@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Copyright Section */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>جميع الحقوق محفوظة © 2024 جريت ستاك</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;