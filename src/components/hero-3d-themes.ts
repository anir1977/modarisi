export type SubjectId = "maths" | "physique" | "svt" | "philo";

export interface SubjectTheme {
  id: SubjectId;
  label: string;
  tagline: string;
  /** hero background for this subject */
  mainBg: string;
  /** glow colour */
  glow: string;
  /** accent for dots and buttons */
  accent: string;
  /** main colour of the 3D object */
  object: string;
  /** secondary colour of the 3D object */
  object2: string;
}

export const SUBJECTS: SubjectTheme[] = [
  {
    id: "maths",
    label: "الرياضيات",
    tagline: "امتحانات وطنية ودروس — خطوة بخطوة.",
    mainBg: "#1b1e63",
    glow: "#3b4bf0",
    accent: "#7c8cff",
    object: "#3b4bf0",
    object2: "#f2b233",
  },
  {
    id: "physique",
    label: "الفيزياء والكيمياء",
    tagline: "فهم القاعدة أولاً، ثم التطبيق.",
    mainBg: "#0b3b36",
    glow: "#14b8a6",
    accent: "#5eead4",
    object: "#14b8a6",
    object2: "#f2b233",
  },
  {
    id: "svt",
    label: "علوم الحياة والأرض",
    tagline: "ملخصات واضحة بلا حفظ أعمى.",
    mainBg: "#123f1d",
    glow: "#22c55e",
    accent: "#86efac",
    object: "#22c55e",
    object2: "#f2b233",
  },
  {
    id: "philo",
    label: "الفلسفة",
    tagline: "مفاهيم منهجية جاهزة للامتحان.",
    mainBg: "#3d2b07",
    glow: "#f2b233",
    accent: "#fde68a",
    object: "#f2b233",
    object2: "#2b2fb3",
  },
];
