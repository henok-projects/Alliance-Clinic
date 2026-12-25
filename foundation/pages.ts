import { copy, type Lang } from "./content";
export const language = (value: string): Lang => (value === "am" ? "am" : "en");
export const profiles: {
  name: string;
  role: Record<Lang, string>;
  verified: boolean;
}[] = [];
export const emergency = {
  en: "For a life-threatening emergency, contact local emergency services or go to the nearest emergency department immediately. Do not wait for a website reply.",
  am: "ሕይወትን ለአደጋ የሚያጋልጥ ሁኔታ ሲያጋጥም ወዲያውኑ የአካባቢዎን የድንገተኛ ጊዜ አገልግሎት ያነጋግሩ ወይም በአቅራቢያዎ ወዳለ የድንገተኛ ሕክምና ክፍል ይሂዱ። የድረ ገጽ ምላሽ አይጠብቁ።",
};
export const text = {
  en: {
    services: "Find the care you need",
    browse: "Browse by service",
    includes: "What’s included",
    related: "Related services",
    next: "What happens next",
    nextText:
      "The team will contact you to confirm availability. Ask about preparation, results and any follow-up when you speak.",
    visit: "Plan your visit",
    faq: "Common questions",
    about: "About Alliance",
    story:
      "Alliance brings consultations, testing and follow-up together. Our aim is to make care easier to reach for individuals and families in Addis Ababa.",
    values: "How we care",
    approach:
      "We start by listening to your concerns. We explain the assessment, discuss your options and plan follow-up with you. Our values are dignity, clear communication, evidence-based care and continuous improvement.",
    team: "Who supports your visit",
    roles: [
      "Clinic governance and management",
      "Medical director / clinical lead",
      "General practice and specialist care",
      "Laboratory and imaging",
      "Nursing and patient support",
      "Appointments, records and operations",
    ],
    contact: "Contact Alliance",
    privacy: "Your information",
    notice: [
      "Care Guide answers clinic questions. An optional provider may classify questions outside Ethiopia if enabled. Leave out personal information. We count requests for one minute to limit abuse.",
      "We use your contact details to respond to requests. A visit request also includes your service choice and preferred date and time. Sending a request does not book an appointment.",
      "Send only what we need to contact you. Leave out medical records, sensitive details and urgent concerns. Email delivery may involve a provider outside Ethiopia.",
      "Feedback can be anonymous. Permission to contact you and permission to publish an anonymised excerpt are separate choices. Both are optional.",
      "We use a cookie to remember your language. Search runs on your device. Contact the clinic to ask about access, correction, deletion or how long information is kept.",
    ],
    appointment: "Request a visit",
    intro:
      "Choose a preferred time. Staff must confirm availability before anything is booked.",
    safety:
      "For general enquiries only. Leave out sensitive medical information.",
  },
  am: {
    services: "የሚፈልጉትን አገልግሎት ያግኙ",
    browse: "አገልግሎቶችን ይመልከቱ",
    includes: "የሚያካትታቸው አገልግሎቶች",
    related: "ተዛማጅ አገልግሎቶች",
    next: "ቀጣዩ እርምጃ",
    nextText: "ቡድኑ የቀጠሮ ጊዜውን ለማረጋገጥ ያነጋግርዎታል። ስለ ዝግጅት፣ ውጤትና ክትትል ይጠይቁ።",
    visit: "ጉብኝትዎን ያቅዱ",
    faq: "ተደጋጋሚ ጥያቄዎች",
    about: "ስለ አላያንስ",
    story:
      "አላያንስ በአያት ምክክር፣ ምርመራና ክትትልን በአንድ ቦታ ያቀርባል። ዓላማችን በአዲስ አበባ ለግለሰቦችና ለቤተሰቦች ሕክምናን ተደራሽ ማድረግ ነው።",
    values: "የእኛ የሕክምና አቀራረብ",
    approach:
      "በመጀመሪያ ጥያቄዎችዎን እናዳምጣለን። የምርመራ ውጤትንና አማራጮችን እናብራራለን። ክትትልን አብረን እናቅዳለን። ክብር፣ ግልጽ ግንኙነት፣ በማስረጃ የተደገፈ ሕክምናና ቀጣይነት ያለው መሻሻል እሴቶቻችን ናቸው።",
    team: "የሕክምና ቡድናችን",
    roles: [
      "የክሊኒኩ አመራርና አስተዳደር",
      "የሕክምና ዳይሬክተር",
      "አጠቃላይና የስፔሻሊስት ሕክምና",
      "ላቦራቶሪና የምስል ምርመራ",
      "ነርሲንግና የታካሚ ድጋፍ",
      "ቀጠሮ፣ መዝገብና አስተዳደር",
    ],
    contact: "አላያንስን ያግኙ",
    privacy: "የግል መረጃዎ",
    notice: [
      "የክሊኒኩ መመሪያ ጥያቄዎችን ለመመደብ ከኢትዮጵያ ውጭ ያለ አቅራቢ ሊጠቀም ይችላል። የግል መረጃ አይላኩ። ብዙ ጥያቄዎችን ለመገደብ ለአንድ ደቂቃ እንቆጥራለን።",
      "መረጃዎን ለጥያቄዎ ምላሽ ለመስጠት እንጠቀማለን። የቀጠሮ ጥያቄ የአገልግሎት ምርጫዎን፣ ቀንና ሰዓትን ያካትታል። ጥያቄ መላክ ቀጠሮ መረጋገጡን አያሳይም።",
      "እርስዎን ለማግኘት የሚያስፈልገውን ብቻ ይላኩ። የሕክምና መዝገብ፣ ሚስጥራዊ ዝርዝርና አስቸኳይ ጥያቄ አይላኩ። ኢሜይል ከኢትዮጵያ ውጭ ባለ አቅራቢ ሊተላለፍ ይችላል።",
      "ስምዎን ሳይገልጹ አስተያየት መስጠት ይችላሉ። እንድናነጋግርዎትና ስምዎን ሳንጠቅስ አስተያየትዎን እንድናትም የሚሰጡት ፈቃድ የተለያየና በፈቃድዎ ነው።",
      "የቋንቋ ምርጫዎን በኩኪ እናስቀምጣለን። ፍለጋው በመሣሪያዎ ላይ ይከናወናል። መረጃዎን ለማየት፣ ለማስተካከል፣ ለማስወገድ ወይም ስለሚቆይበት ጊዜ ለመጠየቅ ክሊኒኩን ያነጋግሩ።",
    ],
    appointment: "ቀጠሮ ይጠይቁ",
    intro: "የሚመችዎትን ሰዓት ይምረጡ። ቀጠሮው የሚጸናው ቡድኑ ካረጋገጠ በኋላ ነው።",
    safety: "ለአጠቃላይ ጥያቄዎች ብቻ። ሚስጥራዊ የጤና መረጃ አያስገቡ።",
  },
};
export function faq(lang: Lang) {
  const c = copy[lang],
    am = lang === "am";
  return [
    ...c.faqs,
    [am ? "የሥራ ሰዓትዎ መቼ ነው?" : "When is the clinic open?", c.schedule],
    [
      am ? "ውጤት ወይም መዝገብ እንዴት አገኛለሁ?" : "How do I collect records or results?",
      am
        ? "ለመቀበልና ለክትትል ክሊኒኩን በቀጥታ ያነጋግሩ።"
        : "Contact the clinic directly for collection and follow-up instructions.",
    ],
    [am ? "ምን አገልግሎቶች አሉ?" : "What services are available?", c.all],
    [
      am ? "የአስቸኳይ ሕክምና አገልግሎት አለ?" : "What about urgent care or emergencies?",
      (am
        ? "አስቸኳይ ምርመራ በሥራ ሰዓት ብቻ ይሰጣል። "
        : "Urgent assessment is available during clinic hours only. ") +
        emergency[lang],
    ],
  ];
}
