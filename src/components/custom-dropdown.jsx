import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function CustomDropdown({
  label,
  options,
  value,
  onChange,
  isOpen,
  onToggle,
}) {
  // Normalize value: if it's a string, keep it as is, if it's an object, take the label
  const displayValue = typeof value === "string" ? value : value?.label;

  return (
    <div className="relative m-0 ">
      {/* Dropdown Button */}
      <button
        type="button"
        onClick={onToggle}
        className="min-w-[250px] md:min-w-full w-full flex items-center justify-between text-placeholder p-3 border border-border rounded-lg bg-transparent md:bg-white shadow-sm hover:shadow-md transition cursor-pointer"
      >
        <span className="flex items-center gap-2">
          {typeof value === "object" && value?.icon && (
            <span>{value.icon}</span>
          )}
          {displayValue || label}
        </span>
        <ChevronDown
          className={`w-4 h-4 transform transition-transform ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      {/* Dropdown Options */}
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute z-10 mt-2 min-w-[220px] w-full bg-white rounded-lg shadow-lg overflow-hidden"
          >
            {options.map((option, index) => (
              <li
                key={index}
                onClick={() => {
                  onChange(option.label);
                  onToggle(); // close when selected
                }}
                className="p-2 text-[#1E3A8A] flex items-center gap-2 hover:bg-blue-100 cursor-pointer transition"
              >
                {option.icon && <span>{option.icon}</span>}
                {option.label}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
