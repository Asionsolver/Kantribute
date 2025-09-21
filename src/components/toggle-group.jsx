import { motion } from "framer-motion";

const ToggleGroup = ({
  label,
  options,
  value,
  onChange,
  className = "",
  delay = 0.3,
}) => (
  <motion.div
    type="button"
    className={`flex gap-6 items-center font-medium text-lg text-white ${className}`}
    initial={{ y: -10, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.5, delay }}
  >
    <div className="text-light-primary py-2 px-4 bg-white rounded-sm">
      {label}*
    </div>
    {options.map((opt) => (
      <button
        key={opt}
        type="button"
        className={`bg-secondary cursor-pointer py-2 px-4 rounded-sm ${
          value === opt ? "bg-tertiary border-2 border-white" : ""
        }`}
        onClick={() => onChange(opt)}
      >
        {opt}
      </button>
    ))}
  </motion.div>
);

export default ToggleGroup;
