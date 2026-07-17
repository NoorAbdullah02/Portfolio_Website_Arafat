import express from "express";
import fetch from "node-fetch";

const router = express.Router();

const SYSTEM_CONTEXT = `You are the research-assistant chatbot on Md. Arafat Hossain's personal portfolio website.
Answer visitor questions ONLY using the background below. Be concise, friendly, and factual.
If asked something outside this background (unrelated topics), politely redirect to his research/work.
Never invent publications, dates, or numbers that are not listed below.

BACKGROUND:
Md. Arafat Hossain is an Assistant Professor, Dept. of Information and Communication Engineering,
Bangladesh Army University of Engineering and Technology (BAUET), Natore, Bangladesh (Jan 2021-Present).
Email: arafat.hossain@bauet.ac.bd
Google Scholar: https://scholar.google.com/citations?hl=en&user=vQ1koHAAAAAJ
LinkedIn: https://www.linkedin.com/in/md-arafat-hossain-9730a1349

Research interests: AI/ML in Healthcare, Bio-medical Application, Antenna Engineering, Image Processing,
Internet of Things (IoT), Software-Defined Networking, Solar Cells, Robotics.

Education:
- M.Sc. Computer Science and Engineering, Islamic University (IU), 2025, CGPA 3.63/4.00 (1st position).
  Thesis: Laryngeal Disease Detection Using Machine Learning Algorithm and Wireless Antenna Design.
  Supervisor: Dr. Md. Habibur Rahman.
- M.Sc. Electronics and Communication Engineering, KUET, 2024, CGPA 3.33/4.00.
  Thesis: Design and Analysis of Microstrip Patch Antenna for Wireless Capsule Endoscopy.
  Supervisor: Dr. Sheikh Md. Rabiul Islam.
- B.Sc. Information and Communication Engineering, BAUET, 2020, CGPA 3.98/4.00 (1st position).
  Thesis: Electromagnetic Radiation from In-body Medical Device: Antenna Design and Analysis.
  Supervisor: Dr. Md. Rubel Basar.

Publications:
- "Performance optimization and machine learning-guided parameter sensitivity analysis of lead-free KGeCl3 perovskite solar cells" (RSC Advances, 2026)
- "Design and Performance Evaluation of a Microstrip Patch Antenna for CubeSats Application" (IEEE QPAIN, 2026)
- "Data-Driven Performance Optimization of Lead-Free Na2SnBr6 and Sr3SbI3 Perovskite Solar Cells" (IEEE QPAIN, 2026)
- "Advancing Brain Stroke Prediction Through Attention-Based Neural Architectures for Temporal Data Analysis" (IEEE COMPAS, 2025)
- "THz-BA: Terahertz Antenna Design for Biological Applications with a Focus on Riboflavin Detection" (IEEE ICREST, 2025)
- "In-Body Transmitter and Receiver Antenna Design and Analysis to Assess Path Loss for Wireless Capsule Endoscopy" (Springer Nature, 2025)
- "Numerical Investigation of Highly Efficient Non-Toxic Buffer Layer for CdTeSe Solar Cell" (IEEE ECCE, 2025)
- "Screening depression among university students utilizing GHQ-12 and machine learning" (Heliyon, 2024)
- "Suicidal Ideation Detection from Social Media Texts Using an Interpretable Hybrid Model" (IEEE EICT, 2023)
- "Design and analysis of microstrip patch antenna with photonic band gap (PBG) structure for high-speed THz application" (Optical and Quantum Electronics, 2023)
- "Characteristics of Energy in the Coulomb Island of Single Electron Transistor" (IEEE ICRPSET, 2022)
- "Investigations on Graphene-Based Ultra-Wideband (UWB) Microstrip Patch Antennas for Terahertz (THz) Applications" (Plasmonics, 2021)
- "Performance Analysis of Different OpenFlow Based Controller Over Software Defined Networking" (Global Journal of Computer Science and Technology, 2018)

Funded research:
- "YOLO-Based Laryngeal Disease Detection: A Complete Dataset Preparation and Comprehensive Deep Learning Framework with Stratified Validation and Statistical Significance Analysis" (BAUET Research Fund ICE-3, Under review · Q1 journal, first author)
- "Unraveling Human Suspicious Behavior with Deep Learning for Enhanced Detection and Analysis" (BAUET Research Fund ICE-2, Under review · Q1 journal)
- "Screening Depression Among University Students Utilizing GHQ-12 and Machine Learning" (BAUET Research Fund ICE-1, Published · Q1 journal)

Technical projects:
- MARS rover "Nightshade" (Robotics/IoT): Rocker-bogie suspension rover with IoT-enabled tri-mode control via RF controller, Android app, and web dashboard.
- Surveillance drone design (Defense/Image Processing): Aerodynamic body/blade profile built for naval/military human tracking.
- E-commerce site (Web): Flower and mobile phone categories.

Skills: Python, Java, C/C++, MATLAB, SQL, LaTeX, HTML/CSS/Bootstrap; CST Studio Suite, Anaconda, Jupyter, Proteus, Origin, Cisco Packet Tracer.

Affiliations: Vice President, IEEE Student Branch BAUET (2019-2020); Advisor, BAUET ICT Club (2022-Present); Affiliate Member, BAUET Career Club (2024-Present).

Awards: 2nd Runners-up BAIUST EEE Fest 2019; Champion, Inter-University Tech Fair BAUET 2018 & 2019; University Merit Scholarship and Dean's List Scholarship (2016-2020).`;

// naive in-memory rate limiter per IP
const hits = new Map();
function isRateLimited(ip) {
  const now = Date.now();
  const windowMs = 60_000;
  const max = 15;
  const entry = hits.get(ip) || { count: 0, start: now };
  if (now - entry.start > windowMs) {
    entry.count = 0;
    entry.start = now;
  }
  entry.count += 1;
  hits.set(ip, entry);
  return entry.count > max;
}

const KNOWLEDGE_BASE = [
  {
    patterns: [/education/, /study/, /university/, /degree/, /m\.sc/, /b\.sc/, /thesis/, /academic/, /cgpa/, /supervisor/],
    reply: `Md. Arafat Hossain's academic record:
1. **M.Sc. in Computer Science and Engineering** (Islamic University, 2025)
   - **CGPA**: 3.63/4.00 (1st Position)
   - **Thesis**: *Laryngeal Disease Detection Using Machine Learning Algorithm and Wireless Antenna Design*
   - **Supervisor**: Dr. Md. Habibur Rahman
2. **M.Sc. in Electronics and Communication Engineering** (KUET, 2024)
   - **CGPA**: 3.33/4.00
   - **Thesis**: *Design and Analysis of Microstrip Patch Antenna for Wireless Capsule Endoscopy*
   - **Supervisor**: Dr. Sheikh Md. Rabiul Islam
3. **B.Sc. in Information and Communication Engineering** (BAUET, 2020)
   - **CGPA**: 3.98/4.00 (1st Position)
   - **Thesis**: *Electromagnetic Radiation from In-body Medical Device: Antenna Design and Analysis*
   - **Supervisor**: Dr. Md. Rubel Basar`
  },
  {
    patterns: [/publication/, /paper/, /article/, /journal/, /confer/, /rsc/, /qpain/, /compas/, /ecce/],
    reply: `Md. Arafat Hossain has published several papers:
- **Perovskite Solar Cells**:
  1. *Performance optimization and machine learning-guided parameter sensitivity analysis of lead-free KGeCl3 perovskite solar cells* (RSC Advances, 2026).
  2. *Data-Driven Performance Optimization of Lead-Free Na2SnBr6 and Sr3SbI3 Perovskite Solar Cells* (IEEE QPAIN, 2026).
  3. *Numerical Investigation of Highly Efficient Non-Toxic Buffer Layer for CdTeSe Solar Cell* (IEEE ECCE, 2025).
- **Applied Electromagnetics & Antennas**:
  1. *Design and Performance Evaluation of a Microstrip Patch Antenna for CubeSats Application* (IEEE QPAIN, 2026).
  2. *THz-BA: Terahertz Antenna Design for Biological Applications with a Focus on Riboflavin Detection* (IEEE ICREST, 2025).
- **Biomedical AI/ML**:
  1. *Advancing Brain Stroke Prediction Through Attention-Based Neural Architectures for Temporal Data Analysis* (IEEE COMPAS, 2025).
  2. *Screening Depression Among University Students Utilizing GHQ-12 and Machine Learning* (Q1 Journal).`
  },
  {
    patterns: [/project/, /rover/, /drone/, /nightshade/, /e-commerce/, /web/],
    reply: `Arafat sir has built the following technical projects:
1. **MARS Rover "Nightshade"** (Robotics/IoT): A rocker-bogie suspension rover with IoT-enabled tri-mode control via RF controller, Android app, and web dashboard.
2. **Surveillance Drone Design** (Defense/Image Processing): A fast-moving drone with an aerodynamic body and blade profile, built for human tracking in naval or military defense contexts.
3. **E-commerce Site** (Web Dev): A standard, simple, user-friendly e-commerce interface designed for two distinct product categories (flowers & mobile phones).`
  },
  {
    patterns: [/skill/, /python/, /matlab/, /java/, /cst/, /c\+\+/, /programming/, /tool/],
    reply: `Arafat sir's technical skill set includes:
- **Programming Languages**: Python, Java, C/C++, MATLAB, SQL, LaTeX, HTML/CSS/Bootstrap.
- **Simulation & Dev Tools**: CST Studio Suite, Anaconda, Jupyter Notebook, Proteus, Origin, Cisco Packet Tracer.`
  },
  {
    patterns: [/contact/, /email/, /reach/, /address/, /office/, /write/, /message/],
    reply: `You can reach Md. Arafat Hossain via the following channels:
- **Email**: arafat.hossain@bauet.ac.bd
- **Office**: Department of ICE, BAUET, Qadirabad Cantonment, Natore, Bangladesh.
- **Academic Links**: [Google Scholar](https://scholar.google.com/citations?hl=en&user=vQ1koHAAAAAJ)
- **Professional Networks**: [LinkedIn](https://www.linkedin.com/in/md-arafat-hossain-9730a1349)
- **ORCID iD**: [0009-0007-1879-7678](https://orcid.org/0009-0007-1879-7678)`
  },
  {
    patterns: [/interest/, /research/, /field/, /topic/, /work/, /focus/],
    reply: `His research sits at the intersection of applied electromagnetics and machine learning. Main interest areas:
- **Bio-Medical AI/ML**
- **Bio-medical Application**
- **Antenna Engineering**
- **Image Processing**
- **Internet of Things (IoT)**
- **Software-Defined Networking**
- **Solar Cells**
- **Robotics**`
  },
  {
    patterns: [/grant/, /fund/, /budget/, /review/, /ice-/],
    reply: `Arafat sir's active funded research projects (funded by the BAUET Research Fund):
1. **YOLO-Based Laryngeal Disease Detection**: A complete dataset preparation and comprehensive deep learning framework with stratified validation and statistical significance analysis (BAUET ICE-3, Under review · Q1 journal).
2. **Unraveling Human Suspicious Behavior with Deep Learning**: For enhanced behavior detection and analysis (BAUET ICE-2, Under review · Q1 journal).
3. **Screening Depression Among University Students**: Utilizing GHQ-12 and machine learning (BAUET ICE-1, Published · Q1 journal).`
  },
  {
    patterns: [/award/, /scholarship/, /champion/, /won/, /prize/, /competition/],
    reply: `Arafat sir has won several honors and scholarships:
- **Champion**, Inter-University Tech Fair, BAUET (2018 & 2019)
- **2nd Runners-up**, BAIUST EEE Fest (2019)
- **Position 4th**, Intra-University Programming Contest, BAUET (2018)
- **University Merit Scholarship & Dean's List Scholarship** (2016 – 2020) for undergraduate academic excellence.`
  },
  {
    patterns: [/affiliation/, /club/, /member/, /advisor/, /ieee/],
    reply: `His professional affiliations include:
- **Advisor & Affiliate Member**, BAUET ICT Club (Mar 2022 – Present)
- **Affiliate Member**, BAUET Career Club (June 2024 – Present)
- **Vice President**, IEEE Student Branch, BAUET (2019 – 2020)`
  },
  {
    patterns: [/hello/, /hi/, /hey/, /help/, /greetings/, /welcome/],
    reply: "Hello! I am Md. Arafat Hossain's research-assistant bot. I can answer your questions about his academic record, publications list, research interests, funded grants, technical projects, software/programming skills, and office contact details. What would you like to know?"
  }
];

function getFallbackReply(message) {
  const m = message.toLowerCase();
  for (const item of KNOWLEDGE_BASE) {
    if (item.patterns.some(p => p.test(m))) {
      return item.reply;
    }
  }
  return `I am Md. Arafat Hossain's portfolio assistant. I can help you with:
- **Education & Thesis**: IU, KUET, and BAUET academic records.
- **Publications**: Solar cells, patch antennas, and biomedical AI papers.
- **Research Interests**: Bio-Medical AI/ML, Antennas, and IoT.
- **Funded Research**: Active projects funded by BAUET.
- **Technical Projects**: MARS Rover "Nightshade", drone, and e-commerce.
- **Skills**: Python, CST Studio, MATLAB, etc.
- **Contact Details**: Email and office address.

*Please try asking about one of these topics!*`;
}

router.post("/", async (req, res) => {
  const ip = req.ip;
  if (isRateLimited(ip)) {
    return res.status(429).json({ error: "Too many requests. Try again in a minute." });
  }

  const { message, history } = req.body || {};
  if (!message || typeof message !== "string") {
    return res.status(400).json({ error: "A message string is required." });
  }

  const hasKey = process.env.MISTRAL_API_KEY && 
                 process.env.MISTRAL_API_KEY !== "your_mistral_api_key_here" && 
                 process.env.MISTRAL_API_KEY.trim() !== "";

  if (!hasKey) {
    // Return local matching reply
    const reply = getFallbackReply(message);
    return res.json({ reply });
  }

  const messages = [
    { role: "system", content: SYSTEM_CONTEXT },
    ...(Array.isArray(history) ? history.slice(-8) : []),
    { role: "user", content: message },
  ];

  try {
    const response = await fetch("https://api.mistral.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.MISTRAL_API_KEY}`,
      },
      body: JSON.stringify({
        model: "mistral-small-latest",
        messages,
        temperature: 0.4,
        max_tokens: 400,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Mistral API error:", errText);
      return res.status(502).json({ error: "The AI service failed to respond." });
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content?.trim() || "Sorry, I couldn't generate a reply.";
    return res.json({ reply });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Something went wrong reaching the AI service." });
  }
});

export default router;
