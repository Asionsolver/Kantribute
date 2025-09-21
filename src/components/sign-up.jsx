import { ChevronLeft } from "lucide-react";
import CustomDropdown from "./custom-dropdown";
import { days, genders, months, verificationMethods, years } from "../../data";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { motion } from "framer-motion";
import InputField from "./input-field";
import Checkbox from "./check-box";
import ToggleGroup from "./toggle-group";

import { validateSignUp } from "../utils/validate-form";
import FadeIn from "./fade-in";
import TermAndCondition from "./term-and-condition";
import { useForm } from "../hooks/useForm";
const SignUp = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [accountType, setAccountType] = useState("Personal");
  const [verifyType, setVerifyType] = useState("Phone number");
  const [month, setMonth] = useState("");

  const [showPasswordGuide, setShowPasswordGuide] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // custom hook
  const { formData, setFormData, errors, setErrors, handleInputChange } =
    useForm({
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      accountType: "Personal", // default value
      verifyType: "Phone number", // default value
      gender: "",
      day: "",
      month: "",
      year: "",
    });
  const navigate = useNavigate();

  // Toggle function for password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // update accountType and verifyType into formData
  const handleAccountTypeChange = (value) => {
    setAccountType(value);
    setFormData({ ...formData, accountType: value });
  };

  const handleVerifyTypeChange = (value) => {
    setVerifyType(value);
    setFormData({ ...formData, verifyType: value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // validate form
    const formErrors = validateSignUp(formData);

    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }
    console.log("Form submitted:", formData);
    // If no errors, navigate to OTP page
    navigate("/otp");
  };
  return (
    <div className="h-screen w-full max-w-4xl p-6 flex flex-col  md:text-[1rem]">
      {/* Small Device Content */}
      <Link to="/select-area" className="md:hidden" aria-label="Go back">
        <ChevronLeft className="w-10 h-10 text-light-primary md:hidden  mb-10 cursor-pointer" />
      </Link>

      {/* Small Device Content */}
      <FadeIn>
        <h2 className="md:hidden text-light-primary text-center text-[2rem] font-bold mb-6 md:text-left">
          Create an account
        </h2>
      </FadeIn>

      <FadeIn delay={0.1}>
        <h2 className="hidden md:block md:text-white text-[3.5rem] font-semibold text-center md:text-left">
          Create an account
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
        onSubmit={handleSubmit}
        className="space-y-4"
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        noValidate // Add this to prevent browser validation
      >
        {/* Desktop Device Content */}
        <>
          <ToggleGroup
            label="Select account type"
            options={["Personal", "Organization"]}
            value={accountType}
            onChange={handleAccountTypeChange}
            className="hidden mb-1.5 md:flex text-lg"
            delay={0.2}
          />
          {errors.accountType && (
            <p className="text-red-500 text-sm">{errors.accountType}</p>
          )}
        </>
        <InputField
          name="name"
          placeholder="Name*"
          value={formData.name}
          onChange={handleInputChange}
          error={errors.name}
        />

        <InputField
          type="email"
          name="email"
          placeholder="Email*"
          value={formData.email}
          onChange={handleInputChange}
          error={errors.email}
        />

        {/* Desktop Device Content */}
        <div className="-mb-0 hidden md:block ">
          <CustomDropdown
            label="Select Gender"
            options={genders}
            value={formData.gender}
            onChange={(value) => setFormData({ ...formData, gender: value })}
            isOpen={openDropdown === "gender"}
            onToggle={() =>
              setOpenDropdown(openDropdown === "gender" ? null : "gender")
            }
          />
        </div>

        <div className=" md:mt-2">
          <InputField
            name="phone"
            type="tel"
            placeholder="Phone number*"
            value={formData.phone}
            onChange={handleInputChange}
            error={errors.phone}
          />
        </div>

        {/* Small Device Content */}
        <div className="-mb-6 md:hidden">
          <CustomDropdown
            label="Date of birth*"
            options={months}
            value={month}
            onChange={setMonth}
            isOpen={openDropdown === "month"}
            onToggle={() =>
              setOpenDropdown(openDropdown === "month" ? null : "month")
            }
          />
        </div>

        {/* Desktop Device Content */}
        <div className="w-full mx-auto mt-2">
          <label className="block text-white font-medium mb-2">
            Date of birth
          </label>
          <div className="hidden md:grid grid-cols-1 sm:grid-cols-[1fr_1.5fr_1fr] gap-6">
            <CustomDropdown
              label="Date"
              options={days}
              value={formData.day}
              onChange={(value) => setFormData({ ...formData, day: value })}
              isOpen={openDropdown === "day"}
              onToggle={() =>
                setOpenDropdown(openDropdown === "day" ? null : "day")
              }
            />

            <CustomDropdown
              label="Month"
              options={months}
              value={formData.month}
              onChange={(value) => setFormData({ ...formData, month: value })}
              isOpen={openDropdown === "month"}
              onToggle={() =>
                setOpenDropdown(openDropdown === "month" ? null : "month")
              }
            />
            <CustomDropdown
              label="Year"
              options={years}
              value={formData.year}
              onChange={(value) => setFormData({ ...formData, year: value })}
              isOpen={openDropdown === "year"}
              onToggle={() =>
                setOpenDropdown(openDropdown === "year" ? null : "year")
              }
            />
          </div>
        </div>

        <div className=" -mt-2 md:-mt-2">
          <InputField
            type="password"
            name="password"
            placeholder="Password*"
            value={formData.password}
            onChange={handleInputChange}
            error={errors.password}
            showPassword={showPassword}
          />
        </div>
        {/* Small Device Content */}
        <div className="md:hidden flex items-center justify-between mt-2">
          <div className="flex items-center">
            <Checkbox
              label="Show password"
              checked={showPassword}
              onChange={togglePasswordVisibility}
            />
          </div>
          <button
            type="button"
            className="cursor-pointer -mt-2 bg-negative text-white p-0.1 px-[10px] rounded-full"
            onClick={() => {
              setShowPasswordGuide(!showPasswordGuide);
            }}
          >
            !
          </button>
          {showPasswordGuide && (
            <p className="text-[.875rem] italic text-negative-light font-light  absolute right-6 mt-26 w-72 bg-white p-3 outline-none focus:ring-2 sm:ring-light-primary md:ring-border rounded shadow-lg">
              Password must be at least 8 characters long and include a mix of
              letters, numbers, and special characters.
            </p>
          )}
        </div>
        <div className=" -mt-3 md:-mt-2">
          <InputField
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password*"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            error={errors.confirmPassword}
            showPassword={showPassword}
          />
        </div>
        <div className=" md:hidden flex items-center mt-6">
          <Checkbox
            label="Show password"
            checked={showPassword}
            onChange={togglePasswordVisibility}
          />
        </div>

        {/* Small Device Content */}
        <div className="-mb-7 md:hidden">
          <CustomDropdown
            label="Verify with"
            options={verificationMethods}
            value={verifyType}
            isOpen={openDropdown === "verify"}
            onToggle={() =>
              setOpenDropdown(openDropdown === "verify" ? null : "verify")
            }
            onChange={handleVerifyTypeChange}
          />
        </div>

        {/* Desktop Device Content */}
        <>
          <ToggleGroup
            label="Verify with"
            options={["Phone number", "Email"]}
            value={verifyType}
            onChange={handleVerifyTypeChange}
            className="hidden mt-4 md:flex text-xl"
            delay={0.4}
          />
          {errors.verifyType && (
            <p className="text-red-500 text-sm">{errors.verifyType}</p>
          )}
        </>
        <TermAndCondition />
        {/* Desktop Device Content */}

        <FadeIn className="div" delay={0.6}>
          <button
            type="submit"
            className="hidden md:block w-full bg-secondary text-white py-4 rounded-sm font-semibold transition cursor-pointer"
          >
            Continue
          </button>
        </FadeIn>

        {/* Small Device Content */}

        <FadeIn className="div" delay={0.6}>
          <button
            type="submit"
            className="md:hidden w-full bg-light-primary text-white py-4 rounded-sm font-medium mt-3 transition cursor-pointer"
          >
            Create
          </button>
        </FadeIn>
      </motion.form>
      {/* Desktop Device Content */}
      {/* Footer */}
      <Link
        to="/select-area"
        className="hidden md:block self-center text-lg underline text-white mt-10 text-center md:text-left cursor-pointer"
      >
        Back
      </Link>
    </div>
  );
};

export default SignUp;
