import { ChevronLeft } from "lucide-react";
import { Link, useNavigate } from "react-router";
import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import SuccessPage from "./success-page";

const Otp = ({ phoneNumber = "01521205379", onVerify }) => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(78); // 1:18 in seconds
  const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const [isVerifying, setIsVerifying] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();
  // Handle OTP input
  const handleChange = (index, e) => {
    const value = e.target.value;
    if (isNaN(value)) return;

    const newOtp = [...otp];
    // Only keep the last digit
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto focus to next input
    if (value && index < 3) {
      inputRefs[index + 1].current.focus();
    }
  };

  // Handle keyboard navigation between inputs
  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs[index - 1].current.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs[index - 1].current.focus();
    } else if (e.key === "ArrowRight" && index < 3) {
      inputRefs[index + 1].current.focus();
    }
  };

  // Handle paste functionality
  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 4);
    if (/^\d+$/.test(pastedData)) {
      const newOtp = [...otp];
      for (let i = 0; i < pastedData.length; i++) {
        if (i < 4) newOtp[i] = pastedData[i];
      }
      setOtp(newOtp);

      // Focus on the appropriate input after pasting
      const focusIndex = Math.min(pastedData.length, 3);
      inputRefs[focusIndex].current.focus();
    }
  };

  // Timer countdown effect
  useEffect(() => {
    if (timeLeft <= 0) {
      setResendDisabled(false);
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  // Handle verification
  const verifyCode = () => {
    if (otp.join("").length !== 4) return;

    setIsVerifying(true);
    setTimeout(() => {
      onVerify?.(otp.join(""));
      setIsVerifying(false);
      setShowSuccess(true);
    }, 1500);
  };

  // Handle resend code
  const resendCode = () => {
    setOtp(["", "", "", ""]);
    setTimeLeft(78); // Reset to 1:18
    setResendDisabled(true);

    // Focus on first input
    inputRefs[0].current.focus();
  };

  // Format time as mm:ss
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    if (showSuccess) {
      navigate("/success");
    }
  }, [showSuccess, navigate]);
  return (
    <div className="h-screen w-full max-w-4xl p-6 flex flex-col  md:text-[1rem] ">
      {/* Small Device Content */}

      <motion.button
        className="md:hidden"
        aria-label="Go back"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Link to="/signup">
          <ChevronLeft className="w-10 h-10 text-light-primary md:hidden  mb-10 cursor-pointer" />
        </Link>
      </motion.button>

      {/* Small Device Content */}
      <motion.h2
        className="md:hidden text-light-primary text-center text-[2rem]  font-bold mb-6  md:text-left"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        Enter verification code
      </motion.h2>

      {/* Desktop Device Content */}
      <motion.h2
        className="hidden md:block md:text-white text-[3.5rem] md:mt-15 font-semibold  text-center md:text-left"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        Enter verification code
      </motion.h2>
      {/* Phone number */}
      <motion.div
        className="text-center mb-6"
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <p className="text-sm text-light-primary md:text-white md:mt-10 md:text-lg font-medium">
          We send the code to
        </p>
        <div className="flex items-center justify-center mt-1">
          <p className="text-text-tertiary md:text-white/70">{phoneNumber}</p>
          <button className="text-light-primary md:text-white ml-2 text-sm font-medium">
            Edit
          </button>
        </div>
      </motion.div>

      {/* OTP Input fields */}
      <motion.div
        className="flex gap-3 justify-center mb-5"
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {otp.map((digit, index) => (
          <motion.div
            key={index}
            className="relative"
            whileTap={{ scale: 0.95 }}
          >
            <input
              ref={inputRefs[index]}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={index === 0 ? handlePaste : undefined}
              className={`w-14 h-14 text-xl text-center font-bold border-2 ${
                digit
                  ? "border-light-primary bg-light-primary md:border-secondary md:bg-secondary text-white"
                  : "border-gray-300 text-gray-800"
              } rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 md:focus:ring-secondary focus:border-blue-500 md:focus:border-secondary transition-all duration-200`}
              autoFocus={index === 0}
            />
            {digit === "" && index > 0 && otp[index - 1] !== "" && (
              <motion.div
                layoutId="activeInput"
                className="absolute inset-0 border-2 border-negative rounded-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              />
            )}
          </motion.div>
        ))}
      </motion.div>

      {/* Timer */}
      <motion.p
        className="text-center text-sm md:text-white mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        Code Expire in {formatTime(timeLeft)} min
      </motion.p>

      {/* Action buttons */}
      <motion.div
        className="flex gap-4"
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <motion.button
          className={`flex-1 py-3 px-4 border-2 border-light-primary text-light-primary md:border-secondary md:text-white rounded-md font-medium transition-all ${
            resendDisabled ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={resendDisabled}
          onClick={resendCode}
          whileHover={!resendDisabled ? { scale: 1.02 } : {}}
          whileTap={!resendDisabled ? { scale: 0.98 } : {}}
        >
          Send again
        </motion.button>

        <motion.button
          className={`flex-1 py-3 px-4 bg-light-primary md:bg-secondary text-white rounded-md font-medium transition-all ${
            otp.join("").length !== 4
              ? "opacity-50 cursor-not-allowed"
              : "hover:bg-blue-700 md:hover:bg-amber-500"
          }`}
          disabled={otp.join("").length !== 4 || isVerifying}
          onClick={verifyCode}
          whileHover={otp.join("").length === 4 ? { scale: 1.02 } : {}}
          whileTap={otp.join("").length === 4 ? { scale: 0.98 } : {}}
        >
          {isVerifying ? (
            <motion.span
              className="inline-block"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            >
              ⟳
            </motion.span>
          ) : (
            "Verify"
          )}
        </motion.button>
      </motion.div>
      {/* Desktop Device Content */}
      {/* Footer */}
      <Link
        to="/signup"
        className="hidden md:block self-center text-lg underline text-white mt-10 text-center md:text-left cursor-pointer"
      >
        Back
      </Link>
    </div>
  );
};

export default Otp;
