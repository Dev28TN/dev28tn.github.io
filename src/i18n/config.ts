export const locales = ["en", "fa", "ar"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const dirOf = (l: Locale) => (l === "en" ? "ltr" : "rtl");
export const localeNames: Record<Locale, string> = { en: "English", fa: "فارسی", ar: "العربية" };

export const contact = {
  email: "tehrani.nafise2000@gmail.com",
  phone: "+989027905998",
  phoneLabel: "+98 902 790 5998",
  // Put the full profile URL here and the LinkedIn link appears in the contact section.
  linkedin: "",
  resume: "/Nafise_Tehrani_Resume.pdf",
};
