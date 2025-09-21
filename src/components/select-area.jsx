import { useState } from "react";
import CustomDropdown from "./custom-dropdown";
import { cities, countries, currencies, languages } from "../../data";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router";
import FadeIn from "./fade-in";
import { motion } from "framer-motion";
import TermAndCondition from "./term-and-condition";
import { useForm } from "../hooks/useForm";
const SelectArea = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const { formData, setFormData } = useForm({
    language: languages[0],
    currency: currencies[0],
    country: countries[0],
    city: "",
  });

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted:", formData);

    // Navigate after submit
    navigate("/signup");
  };

  return (
    <div className="h-screen w-full max-w-4xl p-6 flex flex-col">
      {/* Small Device Content */}
      <button className="md:hidden" aria-label="Go back">
        <ChevronLeft className="w-10 h-10 text-light-primary md:hidden mb-10 cursor-pointer" />
      </button>

      {/* Small Device Content */}
      <FadeIn>
        <h2 className="md:hidden text-light-primary text-center text-[2rem]  font-bold mb-6  md:text-left">
          Select to continue
        </h2>
      </FadeIn>

      {/* Desktop Device Content */}
      <FadeIn>
        <h2 className="hidden md:block md:text-white text-[3.5rem] font-semibold mb-6 text-center md:text-left">
          Select an area
        </h2>
      </FadeIn>
      <FadeIn delay={0.2}>
        <div className="hidden md:block mb-8">
          <p>
            <span className="text-text-secondary">
              Already have an account?
            </span>{" "}
            <span className="text-white underline cursor-pointer">Sign In</span>
          </p>
        </div>
      </FadeIn>

      <motion.form
        className="space-y-4"
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        onSubmit={handleSubmit}
      >
        <div className="md:flex gap-6">
          {/* Language */}
          <div className="w-full flex justify-between items-center md:block  gap-4  md:flex-col">
            <label className="font-semibold md:block text-xl text-blue-600 md:text-white mb-2">
              Language
            </label>
            <CustomDropdown
              label="Select Language"
              options={languages}
              value={formData.language}
              onChange={(val) => setFormData({ ...formData, language: val })}
              isOpen={openDropdown === "language"}
              onToggle={() =>
                setOpenDropdown(openDropdown === "language" ? null : "language")
              }
            />
          </div>

          {/* Currency */}
          <div className="w-full mt-5 md:mt-0 flex justify-between items-center md:block gap-4  md:flex-col">
            <label className="font-semibold md:block text-xl text-blue-600 md:text-white mb-2">
              Currency
            </label>
            <CustomDropdown
              label="Select Currency"
              options={currencies}
              value={formData.currency}
              onChange={(val) => setFormData({ ...formData, currency: val })}
              isOpen={openDropdown === "currency"}
              onToggle={() =>
                setOpenDropdown(openDropdown === "currency" ? null : "currency")
              }
            />
          </div>
        </div>

        {/* Country */}
        <div>
          <label className="font-semibold block text-xl text-blue-600 md:text-white mb-2">
            Country
          </label>
          <CustomDropdown
            label="Select Country"
            options={countries}
            value={formData.country}
            onChange={(val) => setFormData({ ...formData, country: val })}
            isOpen={openDropdown === "country"}
            onToggle={() =>
              setOpenDropdown(openDropdown === "country" ? null : "country")
            }
          />
        </div>

        {/* City */}
        <div>
          <label className="font-semibold block text-xl text-blue-600 md:text-white mb-2">
            City
          </label>
          <CustomDropdown
            label="-Select-"
            options={cities}
            value={formData.city}
            onChange={(val) => setFormData({ ...formData, city: val })}
            isOpen={openDropdown === "city"}
            onToggle={() =>
              setOpenDropdown(openDropdown === "city" ? null : "city")
            }
          />
        </div>

        <div className="hidden md:block">
          <TermAndCondition />
        </div>

        {/* Desktop Device Content */}
        <FadeIn className="div" delay={0.6}>
          <button
            type="submit"
            className="hidden md:block w-full bg-secondary text-white py-4 rounded-sm font-semibold hover:bg-yellow-500 transition cursor-pointer"
          >
            Continue
          </button>
        </FadeIn>

        {/* Or divider */}
        <FadeIn className="div" delay={0.7}>
          <div className="flex items-center justify-center text-border md:text-white  my-8">
            <span className="hidden md:block border-t max-w-[200px]! border-gray-400 flex-grow mr-10"></span>
            Or
            <span className="hidden md:block border-t  max-w-[200px]! border-gray-400 flex-grow ml-10"></span>
          </div>
        </FadeIn>

        {/* Small Device Content */}

        <button
          type="button"
          className=" md:hidden w-full border-2 border-light-primary text-light-primary py-4 mt-2 rounded-lg font-semibold  transition mb-14 hover:border-primary hover:text-primary cursor-pointer"
        >
          Set Location Automatically
        </button>

        {/* Small Device Content */}

        <button
          type="submit"
          className="md:hidden  w-full bg-light-primary text-white py-4 rounded-sm font-semibold  transition hover:bg-primary  cursor-pointer"
        >
          Continue
        </button>

        {/* Desktop Device Content */}
        <button
          type="button"
          className="hidden md:block w-full border border-secondary text-secondary py-4 mt-2 rounded-lg font-semibold hover:bg-yellow-500 hover:text-white transition cursor-pointer"
        >
          Allow Location Automatically
        </button>
      </motion.form>

      {/* Footer */}
      <button className="hidden md:block self-center text-lg underline text-white mt-20 text-center md:text-left cursor-pointer">
        Back
      </button>
    </div>
  );
};

export default SelectArea;
