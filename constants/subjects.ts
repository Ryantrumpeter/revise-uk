export type Topic = {
  id: string;
  title: string;
  questionCount: number;
  icon: string;
};

export type Subject = {
  id: string;
  name: string;
  icon: string;
  iconSet: "ion" | "mci";
  color: string;
  lightColor: string;
  description: string;
  topics: Topic[];
};

export const SUBJECTS: Subject[] = [
  {
    id: "construction",
    name: "Construction",
    icon: "construct-outline",
    iconSet: "ion",
    color: "#2A6FDB",
    lightColor: "#EBF2FF",
    description: "",
    topics: [
      { id: "hscon", title: "Level 1 Health and Safety within a Construction Environment", questionCount: 200, icon: "shield-checkmark-outline" },
    ],
  },
  {
    id: "citb",
    name: "CITB (CSCS Card) Preparation",
    icon: "card-outline",
    iconSet: "ion",
    color: "#E67E22",
    lightColor: "#FDF2E9",
    description: "",
    topics: [
      { id: "operatives", title: "Operatives Test", questionCount: 300, icon: "construct-outline" },
    ],
  },
  {
    id: "health-safety",
    name: "Health and Safety",
    icon: "shield-checkmark-outline",
    iconSet: "ion",
    color: "#8B5CF6",
    lightColor: "#F3EEFF",
    description: "",
    topics: [
      { id: "manual-handling", title: "Level 2 Manual Handling", questionCount: 80, icon: "body-outline" },
      { id: "coshh", title: "Level 2 COSHH", questionCount: 80, icon: "flask-outline" },
      { id: "risk-assessment", title: "Level 2 Risk Assessment", questionCount: 40, icon: "analytics-outline" },
      { id: "retrofit", title: "Level 2 Retrofit", questionCount: 200, icon: "home-outline" },
    ],
  },
  {
    id: "first-aid",
    name: "First Aid",
    icon: "medkit-outline",
    iconSet: "ion",
    color: "#2CB67D",
    lightColor: "#E6FAF4",
    description: "",
    topics: [
      { id: "efaw", title: "Level 3 Emergency First Aid at Work (EFAW)", questionCount: 80, icon: "flash-outline" },
      { id: "epfa", title: "Level 3 Emergency Paediatric First Aid (EPFA)", questionCount: 80, icon: "alert-circle-outline" },
      { id: "faw", title: "Level 3 First Aid at Work (FAW)", questionCount: 160, icon: "medkit-outline" },
      { id: "pfa", title: "Level 3 Paediatric First Aid (PFA)", questionCount: 160, icon: "happy-outline" },
    ],
  },
  {
    id: "water-safety",
    name: "Water Safety",
    icon: "water-outline",
    iconSet: "ion",
    color: "#0EA5E9",
    lightColor: "#E0F2FE",
    description: "",
    topics: [
      { id: "pool-lifeguard", title: "Level 3 UK National Pool Lifeguard", questionCount: 200, icon: "water-outline" },
    ],
  },
];
