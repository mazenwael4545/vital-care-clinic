import bones from "../assets/specialities/bones.png"
import children from "../assets/specialities/children.png"
import dentist from "../assets/specialities/dentist.png"
import eyes from "../assets/specialities/eyes.png"
import internists from "../assets/specialities/internists.png"
import neurology from "../assets/specialities/neurology.png"
import OBS from "../assets/specialities/OBS.png"
import physical from "../assets/specialities/physical.png"

const Speciality = () => {
    const specialities = [
        {
            name: 'القلب',
            logo: internists,
        },
        {
            name: 'الأعصاب',
            logo: neurology,
        },
        {
            name: 'الأطفال',
            logo: children,
        },
        {
            name: 'النساء',
            logo: OBS,
        },
        {
            name: 'العيون',
            logo: eyes,
        },
        {
            name: 'العظام',
            logo: bones,
        },
        {
            name: 'الأسنان',
            logo: dentist,
        },
        {
            name: 'العلاج الطبيعي',
            logo: physical,
        },

    ]
  return (
    <div className="w-[80%] m-auto mt-20 flex flex-col justify-center items-center gap-10 pb-20 text-[#1F2937]">
      <h1 className="font-['Mada'] text-4xl font-bold">أختار التخصص</h1>
      <p className="text-md text-[#1F2937]/70">خطوة واحدة تفصلك عن الرعاية التي تستحقها..اختر التخصص الآن</p>
      {/* specialities */}
      <div className="grid grid-cols-4 grid-rows-2 gap-12">
        {specialities.map((s, i)=> (
            <div key={i} className="flex flex-col gap-2 justify-center items-center">
                <div className="w-[150px] h-[150px] flex justify-center items-center rounded-full shadow-lg p-5 cursor-pointer hover:shadow-xl transition-all hover:translate-y-[-10px]">
                    <img src={s.logo} alt={s.name} className="w-full object-ceover"/>
                </div>
                <span className="text-lg text-[#1F2937]/70">{s.name}</span>
            </div>
        ))}
      </div>
    </div>
  );
};

export default Speciality;
