const web = ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"];
const tools = ["Power BI", "Figma", "Git"];

export const skills = [
  {
    id: "web",
    color: "pink",
    title: { ar: "تطوير الويب", en: "Web development" },
    items: { ar: web, en: web },
  },
  {
    id: "tools",
    color: "blue",
    title: { ar: "الأدوات", en: "Tools" },
    items: { ar: tools, en: tools },
  },
  {
    id: "soft",
    color: "green",
    title: { ar: "مهارات شخصية", en: "Soft skills" },
    items: {
      ar: ["حل المشكلات", "التواصل", "العمل الجماعي", "التعلم المستمر"],
      en: ["Problem solving", "Communication", "Teamwork", "Continuous learning"],
    },
  },
];