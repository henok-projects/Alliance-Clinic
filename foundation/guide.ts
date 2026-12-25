export const urgent = (value: string) =>
  /chest pain|(?:trouble|difficulty) breathing|can(?:not|.?t) breathe|severe bleeding|unconscious|stroke|seizure|overdose|suicid|self[- ]?harm|emergency|የ?ደረት (?:ህመም|ሕመም|ያመኛል)|ደረቴን? ያመኛል|መተንፈስ አልችልም|ትንፋሽ አጠረኝ|የትንፋሽ እጥረት|የመተንፈስ ችግር|ከባድ ደም መፍሰስ|ራሱን ሳተ|ራስን መሳት|ራሴን ማጥፋት|ራስን ማጥፋት|ድንገተኛ|ስትሮክ|መናድ/i.test(
    value.normalize("NFKC").replace(/[\s፡]+/g, " "),
  );
export const guide = {
  en: {
    title: "Care Guide",
    heading: "Alliance Care Guide",
    subtitle: "Services, visits, and clinic information",
    close: "Close",
    notice: "Guidance only. Do not share personal health details.",
    welcome:
      "Hello — I’m the Alliance Care Guide. I can help you find services, appointment information, clinic hours, directions, and contact details. I cannot provide medical advice or emergency assistance.",
    question: "Ask about services, appointments, or location",
    send: "Send",
    thinking: "Preparing a reply",
    personal: "Need personal help?",
    direct: "Contact Alliance directly",
    help: "I can help with appointments, services, hours, directions and contact details. Please choose a question below or contact the clinic.",
    error: "Please call the clinic or try again shortly.",
    topics: [
      "What are your opening hours?",
      "Where is the clinic?",
      "How do I request an appointment?",
      "What services are available?",
      "How can I contact Alliance?",
    ],
    appointment:
      "Choose a service or “Not sure”, pick a preferred date and time, then enter your name and phone number. Review and send your request. Your appointment is confirmed only when the clinic contacts you.",
  },
  am: {
    title: "የክሊኒኩ መመሪያ",
    heading: "የአላያንስ ክሊኒክ መመሪያ",
    subtitle: "አገልግሎቶች፣ ጉብኝት እና የክሊኒኩ መረጃ",
    close: "ዝጋ",
    notice: "ለመረጃ ብቻ። የግል የጤና መረጃ አይላኩ።",
    welcome:
      "ሰላም፣ የአላያንስ ክሊኒክ መመሪያ ነኝ። ስለ አገልግሎቶች፣ ቀጠሮ፣ የሥራ ሰዓት፣ አቅጣጫ እና አድራሻ መረጃ መስጠት እችላለሁ። የሕክምና ምክር ወይም የአደጋ ጊዜ እርዳታ አልሰጥም።",
    question: "ስለ አገልግሎት፣ ቀጠሮ ወይም አድራሻ ይጠይቁ",
    send: "ላክ",
    thinking: "መልስ እየተዘጋጀ ነው",
    personal: "እርዳታ ይፈልጋሉ?",
    direct: "አላያንስን በቀጥታ ያግኙ",
    help: "ስለ አገልግሎቶች፣ ቀጠሮ፣ የሥራ ሰዓትና አድራሻ መረጃ እሰጣለሁ። ከታች ጥያቄ ይምረጡ ወይም ክሊኒኩን ያነጋግሩ።",
    error: "ወደ ክሊኒኩ ይደውሉ ወይም ቆይተው ይሞክሩ።",
    topics: [
      "የሥራ ሰዓታችሁ መቼ ነው?",
      "ክሊኒኩ የት ነው?",
      "ቀጠሮ እንዴት ልጠይቅ?",
      "ምን አገልግሎቶች አሉ?",
      "አላያንስን እንዴት ላግኝ?",
    ],
    appointment:
      "አገልግሎት ይምረጡ። የሚመችዎትን ቀንና ሰዓት ይምረጡ፣ ስምና ስልክ ቁጥርዎን ያስገቡ። ጥያቄዎን አረጋግጠው ይላኩ። ቀጠሮው የሚጸናው ክሊኒኩ ካረጋገጠ በኋላ ነው።",
  },
};
export type Reply = { answer: string; href?: string; label?: string };
