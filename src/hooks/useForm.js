import { useState } from "react";

export const useForm = (initialFields) => {
  const [formData, setFormData] = useState(initialFields);
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return { formData, setFormData, errors, setErrors, handleInputChange };
};
