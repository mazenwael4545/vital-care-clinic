import CAT from "../../components/CAT";
import Doctors from "../../components/Doctors";
import Hero from "../../components/Hero";
import Speciality from "../../components/Speciality";

const Home = () => {
  return (
    <div className="w-[100%]">
      <Hero />
      <Speciality />
      <Doctors />
      <CAT />
    </div>
  );
};

export default Home;
