export const validateSignUp = (formData) => {
  const newErrors = {};

  if (!formData.name.trim()) newErrors.name = "Name is required";
  if (!formData.email.trim()) newErrors.email = "Email is required";
  if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
  if (!formData.password) newErrors.password = "Password is required";
  if (!formData.confirmPassword)
    newErrors.confirmPassword = "Please confirm your password";
  if (!formData.accountType) newErrors.accountType = "Account type is required";
  if (!formData.verifyType)
    newErrors.verifyType = "Verification method is required";
  if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
    newErrors.email = "Email address is invalid";
  }

  if (formData.password && formData.password.length < 8) {
    newErrors.password = "Password must be at least 8 characters";
  }

  if (
    formData.confirmPassword &&
    formData.password !== formData.confirmPassword
  ) {
    newErrors.confirmPassword = "Passwords do not match";
  }

  return newErrors;
};
