import { categories } from "./catalog";

export type Category = (typeof categories)[number];
type Description = { name: string; summary: string; includes: string[] };
type Service = {
  id: Category;
  verified: false;
  related: Category[];
  en: Description;
  am: Description;
};
export const services: Service[] = [
  {
    id: "health-checkups",
    verified: false,
    related: ["diagnostics", "chronic-care"],
    en: {
      name: "Comprehensive Health Check-ups",
      summary:
        "Preventive check-ups, laboratory screening, and consultations for adults and children.",
      includes: [
        "General medical consultation",
        "Preventive screening",
        "Laboratory testing",
        "Chronic disease screening",
        "Wellness guidance",
        "Follow-up planning",
      ],
    },
    am: {
      name: "አጠቃላይ የጤና ምርመራ",
      summary: "ለአዋቂዎችና ለሕፃናት የጤና ምርመራና ምክክር።",
      includes: [
        "አጠቃላይ ምክክር",
        "የቅድመ መከላከል ምርመራ",
        "የላቦራቶሪ ምርመራ",
        "የሥር የሰደደ በሽታ ምርመራ",
        "የጤና ምክር",
        "የክትትል ዕቅድ",
      ],
    },
  },
  {
    id: "urgent-care",
    verified: false,
    related: ["diagnostics", "specialist-consultations"],
    en: {
      name: "Urgent care during clinic hours",
      summary:
        "Assessment and treatment for urgent concerns during scheduled clinic hours.",
      includes: [
        "Urgent assessment",
        "Injury and illness care",
        "On-site diagnostics",
        "Treatment planning",
        "Referral coordination",
        "Follow-up guidance",
      ],
    },
    am: {
      name: "የአስቸኳይ ሕክምና አገልግሎት",
      summary: "በክሊኒኩ የሥራ ሰዓት ለአስቸኳይ የጤና ችግሮች ምርመራና ሕክምና።",
      includes: [
        "አስቸኳይ ምርመራ",
        "የጉዳትና የበሽታ ሕክምና",
        "የክሊኒክ ምርመራ",
        "የሕክምና ዕቅድ",
        "ሪፈራል",
        "የክትትል ምክር",
      ],
    },
  },
  {
    id: "chronic-care",
    verified: false,
    related: ["diagnostics", "home-care"],
    en: {
      name: "Diabetes & Hypertension Care",
      summary:
        "Evaluation, treatment, monitoring, and follow-up for diabetes and blood pressure conditions.",
      includes: [
        "Blood pressure monitoring",
        "Blood glucose assessment",
        "Medication review",
        "Lifestyle counseling",
        "Routine follow-up",
        "Complication screening",
      ],
    },
    am: {
      name: "የስኳርና የደም ግፊት ሕክምና",
      summary: "ለስኳርና ለደም ግፊት ታካሚዎች ምርመራ፣ ሕክምናና ክትትል።",
      includes: [
        "የደም ግፊት ክትትል",
        "የደም ስኳር ምርመራ",
        "የመድኃኒት ግምገማ",
        "የአኗኗር ምክር",
        "መደበኛ ክትትል",
        "የተጓዳኝ ችግሮች ምርመራ",
      ],
    },
  },
  {
    id: "specialist-consultations",
    verified: false,
    related: ["health-checkups", "diagnostics"],
    en: {
      name: "Specialist Consultations",
      summary:
        "Access specialist care for ENT, eye health, dermatology, and minor procedures.",
      includes: [
        "ENT consultations",
        "Eye health consultations",
        "Dermatology care",
        "Minor procedures",
        "Circumcision services",
        "Coordinated referrals",
      ],
    },
    am: {
      name: "የስፔሻሊስት ምክክር",
      summary: "የጆሮ፣ የአፍንጫ፣ የጉሮሮ፣ የዓይንና የቆዳ ሕክምና።",
      includes: [
        "የጆሮ አፍንጫና ጉሮሮ ምክክር",
        "የዓይን ምክክር",
        "የቆዳ ሕክምና",
        "ቀላል ቀዶ ሕክምና",
        "ግርዛት",
        "ሪፈራል",
      ],
    },
  },
  {
    id: "family-wellness",
    verified: false,
    related: ["health-checkups", "specialist-consultations"],
    en: {
      name: "Family Planning & Wellness",
      summary:
        "Confidential family planning, reproductive health, and wellness consultations for individuals and families.",
      includes: [
        "Family planning counseling",
        "Birth control options",
        "Reproductive health care",
        "General consultations",
        "Wellness guidance",
        "Follow-up support",
      ],
    },
    am: {
      name: "የቤተሰብ ምጣኔና ጤና",
      summary: "ለግለሰቦችና ለቤተሰቦች የሥነ ተዋልዶና የጤና ምክክር።",
      includes: [
        "የቤተሰብ ምጣኔ ምክር",
        "የወሊድ መቆጣጠሪያ አማራጮች",
        "የሥነ ተዋልዶ ጤና",
        "አጠቃላይ ምክክር",
        "የጤና ምክር",
        "ክትትል",
      ],
    },
  },
  {
    id: "diagnostics",
    verified: false,
    related: ["health-checkups", "specialist-consultations"],
    en: {
      name: "Diagnostic Imaging & Laboratory",
      summary:
        "Ultrasound, X-ray, and comprehensive laboratory testing with expert interpretation.",
      includes: [
        "Ultrasound",
        "X-ray imaging",
        "Blood testing",
        "Urine analysis",
        "Infection screening",
        "Health panels",
      ],
    },
    am: {
      name: "የምስልና የላቦራቶሪ ምርመራ",
      summary: "አልትራሳውንድ፣ ኤክስሬይና የላቦራቶሪ ምርመራ በአንድ ቦታ።",
      includes: [
        "አልትራሳውንድ",
        "ኤክስሬይ",
        "የደም ምርመራ",
        "የሽንት ምርመራ",
        "የኢንፌክሽን ምርመራ",
        "የጤና ምርመራዎች",
      ],
    },
  },
  {
    id: "home-care",
    verified: false,
    related: ["chronic-care", "specialist-consultations"],
    en: {
      name: "Home Medical Care",
      summary:
        "Professional home visits and follow-up care for patients who need care where they live.",
      includes: [
        "Home visits",
        "Clinical assessment",
        "Treatment support",
        "Medication follow-up",
        "Chronic care support",
        "Referral coordination",
      ],
    },
    am: {
      name: "የቤት ለቤት ሕክምና",
      summary: "ወደ ክሊኒኩ ለመምጣት ለሚቸገሩ ሰዎች የቤት ጉብኝትና ክትትል።",
      includes: [
        "የቤት ጉብኝት",
        "የጤና ምርመራ",
        "የሕክምና ድጋፍ",
        "የመድኃኒት ክትትል",
        "የሥር የሰደደ በሽታ ክትትል",
        "ሪፈራል",
      ],
    },
  },
  {
    id: "infection-care",
    verified: false,
    related: ["diagnostics", "specialist-consultations"],
    en: {
      name: "Infection & Disease Care",
      summary:
        "Testing and treatment support for TB, HIV, malaria, typhoid, urinary, and respiratory infections.",
      includes: [
        "TB testing and care",
        "HIV testing and care",
        "Malaria testing",
        "Typhoid testing",
        "Urinary infection testing",
        "Respiratory assessment",
      ],
    },
    am: {
      name: "የኢንፌክሽንና የበሽታ ሕክምና",
      summary: "የቲቢ፣ ኤች አይቪ፣ ወባ፣ ታይፎይድና ሌሎች ኢንፌክሽኖች ምርመራና ሕክምና።",
      includes: [
        "የቲቢ ምርመራና ሕክምና",
        "የኤች አይቪ ምርመራና ሕክምና",
        "የወባ ምርመራ",
        "የታይፎይድ ምርመራ",
        "የሽንት ቧንቧ ኢንፌክሽን ምርመራ",
        "የመተንፈሻ አካል ምርመራ",
      ],
    },
  },
];
