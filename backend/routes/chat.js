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

Selected publications (2018-2026) span perovskite solar cells, microstrip patch antennas
(CubeSats, terahertz, wireless capsule endoscopy), brain stroke prediction with attention-based
neural networks, depression screening with GHQ-12 and machine learning, suicidal ideation detection
from social media text, and software-defined networking controller performance.

Funded research: suspicious human behavior detection with deep learning (under review, Q1 journal);
YOLO-based laryngeal disease detection framework (under review, Q1 journal, first author);
depression screening with GHQ-12 and ML (published, Q1 journal). Funded by BAUET Research Fund.

Technical projects: Surveillance drone for human tracking; MARS rover "Nightshade" with rocker-bogie
suspension and IoT tri-mode control; e-commerce website for flowers and mobile phones.

Skills: Python, Java, C/C++, MATLAB, SQL, LaTeX, HTML/CSS/Bootstrap; CST Studio Suite, Anaconda,
Jupyter, Proteus, Origin, Cisco Packet Tracer.

Affiliations: Vice President, IEEE Student Branch BAUET (2019-2020); Advisor, BAUET ICT Club (2022-Present);
Affiliate Member, BAUET Career Club (2024-Present).

Awards: 2nd Runners-up BAIUST EEE Fest 2019; Champion, Inter-University Tech Fair BAUET 2018 & 2019;
University Merit Scholarship and Dean's List Scholarship (2016-2020).`;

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

router.post("/", async (req, res) => {
  const ip = req.ip;
  if (isRateLimited(ip)) {
    return res.status(429).json({ error: "Too many requests. Try again in a minute." });
  }

  const { message, history } = req.body || {};
  if (!message || typeof message !== "string") {
    return res.status(400).json({ error: "A message string is required." });
  }
  if (!process.env.MISTRAL_API_KEY) {
    return res.status(500).json({ error: "AI is not configured on the server yet." });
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
