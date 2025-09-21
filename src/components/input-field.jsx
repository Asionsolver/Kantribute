// components/InputField.tsx

const InputField = ({
  type = "text",
  name,
  value,
  placeholder,
  onChange,
  error,
  showPassword = false,
}) => {
  return (
    <div className="mb-4 md:mb-2">
      <input
        type={showPassword ? "text" : type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`min-w-[250px] w-full p-3 outline-none focus:ring-2 sm:ring-light-primary md:ring-border border ${
          error ? "border-red-500" : "border-border"
        } rounded-lg md:bg-white shadow-sm hover:shadow-md transition text-xl placeholder:text-placeholder placeholder:text-[1rem]`}
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default InputField;
