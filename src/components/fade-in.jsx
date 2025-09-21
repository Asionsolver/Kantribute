import { motion } from "framer-motion";

const FadeIn = ({ children, delay = 0.2, className = "div" }) => {
  const Tag = motion[className] || motion.div;
  return (
    <Tag
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </Tag>
  );
};

export default FadeIn;
