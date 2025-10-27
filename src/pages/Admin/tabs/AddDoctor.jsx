import { useState } from "react";
import { CiUser } from "react-icons/ci";
import { useDoctorsContext } from "../../../context/DoctorsContext";

const AddDoctor = () => {
  const { registerDoctor } = useDoctorsContext();
  const [loader, setLoader] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    speciality: "",
    email: "",
    password: "",
    experience: "",
    address: "",
    phone: "",
    fees: "",
    about: "",
  });
  const [doctorImage, setDoctorImage] = useState(null);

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
      const { email, password, ...extraData } = formData;

      await registerDoctor(email, password, extraData, doctorImage);
    } catch (err) {
      console.error(err.message);
    } finally {
      setLoader(false);
    }
  };

  return (
    <div className="text-[#1F2937]">
      <h3 className="font-bold text-xl mb-5">Add Doctor</h3>

      <form
        onSubmit={handleSubmit}
        className="bg-white w-[70%] p-5 rounded-lg flex flex-col gap-4"
      >
        {/* Upload Image */}
        <div className="flex gap-2 items-center">
          <label
            htmlFor="doctorImage"
            className="bg-[#eeeeee] p-4 rounded-full cursor-pointer flex justify-center items-center gap-2"
          >
           <CiUser className="text-4xl" /> 
          </label>
          <input
            type="file"
            id="doctorImage"
            required
            name="doctorImage"
            onChange={(e)=> setDoctorImage(e.target.files[0])}
            className="hidden"
          />
          <span className="text-sm ">
            {doctorImage ? doctorImage.name : "Upload the doctor image"}
          </span>
        </div>

        {/* Full Name & Speciality */}
        <div className="flex gap-2 items-center">
          <input
            type="text"
            required
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="border outline-none border-gray-300 p-2 rounded-md w-[50%]"
          />

          <select
            name="speciality"
            value={formData.speciality}
            onChange={handleChange}
            className="w-[50%] border border-gray-300 p-2 rounded-md outline-none"
          >
            <option value="">Select Speciality</option>
            <option value="cardiology">Cardiology</option>
            <option value="neurology">Neurology</option>
            <option value="orthopedics">Orthopedics</option>
          </select>
        </div>

        {/* Email & Password */}
        <div className="flex gap-2 items-center">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="border outline-none border-gray-300 p-2 rounded-md w-[50%]"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="border outline-none border-gray-300 p-2 rounded-md w-[50%]"
          />
        </div>

        {/* Experience & Address */}
        <div className="flex gap-2 items-center">
          <input
            type="number"
            name="experience"
            placeholder="Years of Experience"
            value={formData.experience}
            onChange={handleChange}
            className="border outline-none border-gray-300 p-2 rounded-md w-[50%]"
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="border outline-none border-gray-300 p-2 rounded-md w-[50%]"
          />
        </div>

        {/* Phone & Fees */}
        <div className="flex gap-2 items-center">
          <input
            type="number"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="border outline-none border-gray-300 p-2 rounded-md w-[50%]"
          />

          <input
            type="number"
            name="fees"
            placeholder="Fees"
            value={formData.fees}
            onChange={handleChange}
            className="border outline-none border-gray-300 w-[50%] p-2 rounded-md"
          />
        </div>

        {/* About */}
        <div className="flex flex-col gap-2">
          <textarea
            name="about"
            placeholder="Tell us about the doctor"
            value={formData.about}
            onChange={handleChange}
            className="border outline-none border-gray-300 p-2 rounded-md"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-500 text-white py-2 px-8 rounded-3xl cursor-pointer hover:bg-blue-600 w-fit"
          disabled={loader}
        >
          {loader ? "loading..." : "Add Doctor"}
        </button>
      </form>
    </div>
  );
};

export default AddDoctor;
