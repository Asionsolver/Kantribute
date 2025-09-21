import { motion } from "framer-motion";
import img from "../assets/success.svg";
import { Link } from "react-router";
const SuccessPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full h-screen  bg-white  flex items-center justify-center flex-col"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 0.2,
        }}
        className="mb-8 w-full max-w-md"
      >
        <img src={img} alt="Success" />
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-center max-w-md"
      >
        <motion.h1
          className="text-3xl font-bold text-light-primary mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Verification Successful!
        </motion.h1>

        <motion.p
          className="text-text-tertiary mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          Your account has been successfully verified. You can now access all
          features of the application.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="py-3 px-8 bg-light-primary hover:bg-blue-600 text-white rounded-md font-medium"
        >
          <Link to="/select-area">Continue</Link>
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default SuccessPage;
