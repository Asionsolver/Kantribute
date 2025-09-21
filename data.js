export const cities = [
  { label: "Dhaka Division" },
  { label: "Chittagong Division" },
  { label: "Khulna Division" },
  { label: "Barishal Division" },
  { label: "Rajshahi Division" },
];

export const languages = [
  { label: "English", icon: "🇬🇧" },
  { label: "Bangla", icon: "🇧🇩" },
];

export const countries = [
  { label: "Bangladesh", icon: "🇧🇩" },
  { label: "India", icon: "🇮🇳" },
  { label: "USA", icon: "🇺🇸" },
];

export const genders = [
  { label: "Male" },
  { label: "Female" },
  { label: "Other" },
];

export const days = Array.from({ length: 5 }, (_, i) => ({
  label: (i + 1).toString(),
}));

export const months = Array.from({ length: 5 }, (_, i) => ({
  label: new Date(2000, i, 1).toLocaleString("default", { month: "long" }),
}));
export const years = Array.from({ length: 5 }, (_, i) => ({
  label: (new Date().getFullYear() - i).toString(),
}));

export const verificationMethods = [
  { label: "Phone Number" },
  { label: "Email" },
];

export const currencies = [{ label: "USD $" }, { label: "BDT ৳" }];
