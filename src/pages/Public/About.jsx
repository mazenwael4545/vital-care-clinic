import Docs from "../../assets/about-docs.jpg";

const About = () => {
  return (
    <div className="w-[80%] m-auto mt-10 text-center mb-40 text-[#4B5563]">
      <h1 className="text-4xl text-[#1F2937]">
        من <span className="font-bold">نحن</span>
      </h1>
      <div className="flex gap-10 mt-15 justify-center items-center" dir="rtl">
        <div className="text-start flex flex-col gap-2 max-w-[50%]">
          <p>
            مرحبًا بكم في فيتال كير، حيث تلتقي الخبرة الطبية بالرعاية الإنسانية.
            تأسست عيادتنا على قناعة راسخة بأن كل مريض deserves رعاية شخصية
            وشاملة تراعي احتياجاته الفريدة وتطلعاته الصحية.
          </p>
          <p>
            فريق فيتال كير comprises أطباء ومتخصصين متميزين يجمعون بين الخبرة
            الطبية العميقة والاهتمام الحقيقي بكل حالة. نؤمن بأن الشفاء يبدأ
            بالاستماع الجيد والفهم العميق، ولهذا نخصص الوقت الكافي لكل مريض
            لضمان رعاية متكاملة.
          </p>
          <p>
            في رحلتنا معكم، نلتزم بأعلى معايير الجودة والسلامة، مستخدمين أحدث
            التقنيات الطبية مع الحفاظ على الدفء الإنساني الذي يجعل من عيادتنا
            منزلًا للرعاية والشفاء.
          </p>
          <p>
            في فيتال كير، نحن رواد في تقديم مفهوم جديد للرعاية الصحية - حيث
            التميز الطبي يلتقي بالابتكار والتكنولوجيا. نؤمن بأن المستقبل الصحي
            يبدأ برعاية استباقية وشخصية، ولهذا نبني خدماتنا حول احتياجاتكم
            الفردية.
          </p>
          <button className="bg-blue-500 px-6 py-2 rounded-4xl w-fit mt-5 m-auto text-white cursor-pointer">
            أعرف المذيد
          </button>
        </div>
        <img
          src={Docs}
          className="w-[350px] h-[350px]  rounded-lg object-fit"
          alt=""
        />
      </div>
    </div>
  );
};

export default About;
