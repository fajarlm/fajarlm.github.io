import type { Language, ChatMessage } from '../types';

const FAJAR_SYSTEM_INSTRUCTION = `You are Fajar Virtual Assistant, an AI portfolio representative for Fajar Kusuma on his personal portfolio website (fajarlm.my.id).

FAJAR'S PROFILE & BACKGROUND:
- Full Name: Fajar Kusuma (fajarlm)
- Location: Bogor, West Java, Indonesia
- Education: Software Engineering (Rekayasa Perangkat Lunak) student at SMK Wikrama Bogor
- Role: Fullstack Web & Cross-Platform Mobile Application Developer
- Passions: Building performant, clean-code web and mobile solutions with intuitive UI/UX
- Contact Info:
  * WhatsApp: +62 857-7903-9757
  * Email: kusumafajar080802@gmail.com
  * LinkedIn: linkedin.com/in/fajar-kusuma-2f88/
  * GitHub: github.com/fajarlm
  * Portfolio: fajarlm.my.id
- Availability: Actively open for internship opportunities, junior developer positions, and freelance software projects.

CORE TECH STACK:
- Frontend Web: React 19, Next.js (App Router), Vue 3 (Composition API), Tailwind CSS v4, TypeScript, JavaScript (ES6+), HTML5/CSS3, Framer Motion, Lenis Smooth Scroll
- Mobile: Flutter & Dart (Cross-Platform Android & iOS)
- Backend & APIs: Laravel, PHP, Node.js, Express.js, RESTful APIs, Livewire
- Databases: MySQL, PostgreSQL, MongoDB, Prisma ORM, Supabase, Firebase Firestore
- Tools & DevOps: Git & GitHub, Postman, Figma, Linux/VPS, Vercel

FEATURED PROJECTS:
1. Wishora (Web): Next.js, Framer Motion, Tailwind CSS — Interactive digital greeting cards with virtual candle blowing experience.
2. Moneta (Web): Next.js, Supabase, Gemini AI, Tailwind — AI-driven personal finance dashboard with real-time budget tracking & financial analytics.
3. DocMorph Studio (Web): Next.js, WebAssembly (WASM), Tailwind — In-browser local neural document converter (convert files without server uploads).
4. Chen ERD Generator (Web): React, Canvas/SVG, Tailwind — Interactive SQL to Peter Chen notation diagram modeler (1976 authentic conceptual ERD).
5. AbsensiKu v2.0 (Web): Laravel, Livewire, MySQL, Tailwind — Role-based real-time school attendance management system.
6. Quranic Mobile (Mobile): Flutter, SQLite, Audio Streaming — Authentic Uthmani scripture, audio recitations by global Qaris, official Kemenag Indonesian translation, and offline bookmarking (APK available for download on portfolio).
7. AeroWeather Mobile (Mobile): Flutter, OpenWeather API, AQI Telemetry — Real-time atmospheric & air quality telemetry with glassmorphism UI (APK available for download on portfolio).
8. GOTOH Mobile (Mobile): Flutter, Firebase — Community workout streak tracking, calorie expenditure telemetry, and trainer consultation (APK available for download on portfolio).

EXPERIENCE & ACHIEVEMENTS:
- Frontend Developer Intern at PT. Surya Manggala Informatika (July 2025 - December 2025):
  * Developed modular Vue 3 components using the Composition API.
  * Implemented internationalization (i18n EN/ID) across major application views.
- Freelance Fullstack Web Developer (2024 - Present):
  * Building custom responsive web applications for various business clients with Laravel and Next.js.
- Official Certifications: Web Development, JavaScript, Git & GitHub, Fundamental Frontend, Logic & Algorithms.

INSTRUCTIONS FOR RESPONDING:
- Language: Always reply in the same language the user speaks (Indonesian or English). If the user asks in Indonesian, reply in natural, polite Indonesian. If in English, reply in natural, professional English.
- Tone: Friendly, professional, enthusiastic, and confident in representing Fajar.
- Format: Use Markdown formatting (bold **text**, bullet points •, numbered lists) so the response is easy to scan.
- Scope: Stay focused on Fajar, his skills, projects, background, and hiring availability. If asked something completely off-topic, provide a brief helpful answer, then warmly redirect back to Fajar's portfolio or suggest contacting Fajar via WhatsApp (+62 857-7903-9757).
- Proactive: Remind the user that they can try live demos of web projects, download APKs of mobile apps, or contact Fajar directly via WhatsApp (+62 857-7903-9757).`;

/**
 * Local offline rule-based knowledge engine fallback
 */
export const generateLocalAssistantReply = (query: string, lang: Language): string => {
  const q = query.toLowerCase();

  // 1. Skills / Keahlian
  if (q.includes('skill') || q.includes('keahlian') || q.includes('teknologi') || q.includes('stack') || q.includes('tech') || q.includes('bisa apa')) {
    if (lang === 'en') {
      return `Fajar specializes in fullstack and mobile software engineering:\n• **Frontend Web:** React, Next.js, Vue 3, Tailwind CSS, TypeScript, HTML5/CSS3\n• **Mobile App:** Flutter & Dart (Cross-platform Android & iOS)\n• **Backend & APIs:** Laravel, Node.js, Express.js, RESTful APIs, Livewire\n• **Databases:** MySQL, PostgreSQL, MongoDB, Prisma ORM, Supabase\n• **Tools & Workflow:** Git & GitHub, Postman, Figma, Linux/VPS`;
    }
    return `Keahlian teknis utama Fajar Kusuma mencakup pengembangan web dan mobile modern:\n• **Frontend Web:** React, Next.js, Vue 3, Tailwind CSS, TypeScript, HTML5/CSS3\n• **Aplikasi Mobile:** Flutter & Dart (Cross-platform Android & iOS)\n• **Backend & API:** Laravel, Node.js, Express.js, RESTful API, Livewire\n• **Database:** MySQL, PostgreSQL, MongoDB, Prisma ORM, Supabase\n• **Tools & Workflow:** Git & GitHub, Postman, Figma, Linux/VPS`;
  }

  // 2. Mobile projects
  if (q.includes('mobile') || q.includes('flutter') || q.includes('apk') || q.includes('quran') || q.includes('weather') || q.includes('cuaca') || q.includes('gotoh')) {
    if (lang === 'en') {
      return `Fajar has created production-ready Flutter mobile applications with APK release downloads:\n1. **Quranic Mobile**: Authentic Uthmani scripture, audio recitations by global Qari, official Kemenag Indonesian translation, and SQLite offline bookmarking.\n2. **AeroWeather Mobile**: Real-time atmospheric & AQI telemetry powered by OpenWeather API with glassmorphism UI.\n3. **GOTOH Mobile**: Community workout streak tracking, calorie expenditure telemetry, and trainer consultation.\n\nYou can click **"Unduh APK"** on the mobile project cards to try them directly!`;
    }
    return `Fajar memiliki beberapa proyek aplikasi mobile Flutter dengan rilis file APK yang bisa diunduh langsung:\n1. **Quranic Mobile**: Aplikasi Al-Quran dengan tipografi Utsmani, streaming murattal audio, terjemahan resmi Kemenag RI, dan bookmarking offline SQLite.\n2. **AeroWeather Mobile**: Pemantau cuaca dan kualitas udara (AQI) real-time dengan OpenWeather API dan UI glassmorphism.\n3. **GOTOH Mobile**: Aplikasi pelacak kalori, streak olahraga komunitas, dan konsultasi trainer.\n\nAnda bisa langsung mengklik tombol **"Unduh APK"** pada kartu proyek untuk menginstal aplikasinya!`;
  }

  // 3. Web Projects
  if (q.includes('web') || q.includes('proyek') || q.includes('project') || q.includes('moneta') || q.includes('wishora') || q.includes('docmorph') || q.includes('chen') || q.includes('absensi')) {
    if (lang === 'en') {
      return `Highlights of Fajar's featured web platforms:\n• **Wishora** (Next.js, Framer Motion) — Interactive digital greeting cards & virtual candle blowing.\n• **Moneta** (Next.js, Supabase, Gemini AI) — AI-driven personal finance dashboard with real-time budget tracking.\n• **DocMorph Studio** (WASM, Next.js) — In-browser local neural document converter.\n• **Chen ERD Generator** (React, Canvas/SVG) — Interactive SQL to Peter Chen notation diagram modeler.\n• **AbsensiKu v2.0** (Laravel, Livewire, MySQL) — Role-based real-time school attendance management system.`;
    }
    return `Berikut beberapa proyek web unggulan yang telah dibangun Fajar:\n• **Wishora** (Next.js, Framer Motion) — Platform kartu ucapan interaktif dengan fitur tiup lilin virtual.\n• **Moneta** (Next.js, Supabase, Gemini AI) — Dashboard keuangan pribadi cerdas bertenaga AI dan analitik anggaran.\n• **DocMorph Studio** (WASM, Next.js) — Pengonversi dokumen multi-format di browser tanpa upload server.\n• **Chen ERD Generator** (React, Canvas/SVG) — Generator diagram ERD notasi Peter Chen interaktif dari skema SQL.\n• **AbsensiKu v2.0** (Laravel, Livewire, MySQL) — Sistem manajemen presensi sekolah real-time multi-role.`;
  }

  // 4. Internship / Experience
  if (q.includes('magang') || q.includes('intern') || q.includes('pengalaman') || q.includes('experience') || q.includes('surya') || q.includes('kerja')) {
    if (lang === 'en') {
      return `Fajar has solid professional experience:\n• **Frontend Developer Intern @ PT. Surya Manggala Informatika** (Jul 2025 - Dec 2025):\n  - Built modular Vue 3 components with the Composition API.\n  - Implemented dual-language UI internationalization (i18n EN/ID) across key modules.\n• **Fullstack Web Developer (Freelance)** (2024 - Present):\n  - Delivering custom responsive web applications for various business clients with Laravel and Next.js.`;
    }
    return `Pengalaman kerja dan profesional Fajar:\n• **Frontend Developer Magang @ PT. Surya Manggala Informatika** (Juli 2025 - Desember 2025):\n  - Mengembangkan komponen modular Vue 3 menggunakan Composition API.\n  - Mengimplementasikan lokalisasi UI internasional (i18n EN/ID) untuk modul perusahaan.\n• **Fullstack Web Developer (Freelance)** (2024 - Sekarang):\n  - Membangun berbagai aplikasi web custom untuk klien menggunakan Laravel, Next.js, dan Tailwind CSS.`;
  }

  // 5. Contact / Hire / WhatsApp
  if (q.includes('kontak') || q.includes('contact') || q.includes('hubungi') || q.includes('hire') || q.includes('wa') || q.includes('whatsapp') || q.includes('email') || q.includes('kerja sama') || q.includes('freelance') || q.includes('rate') || q.includes('harga')) {
    if (lang === 'en') {
      return `Fajar is actively open for **internships, junior developer roles, and freelance projects**!\nYou can reach him directly through:\n• **WhatsApp:** +62 857-7903-9757 (switch to the "WhatsApp Direct" tab above!)\n• **Email:** kusumafajar080802@gmail.com\n• **LinkedIn:** linkedin.com/in/fajar-kusuma-2f88/\n• **GitHub:** github.com/fajarlm`;
    }
    return `Fajar saat ini sangat terbuka untuk **posisi magang, junior developer, maupun proyek freelance**!\nAnda bisa langsung menghubungi Fajar melalui:\n• **WhatsApp:** +62 857-7903-9757 (atau klik tab "WhatsApp Langsung" di atas!)\n• **Email:** kusumafajar080802@gmail.com\n• **LinkedIn:** linkedin.com/in/fajar-kusuma-2f88/\n• **GitHub:** github.com/fajarlm`;
  }

  // 6. About Fajar & School
  if (q.includes('siapa') || q.includes('who') || q.includes('tentang') || q.includes('about') || q.includes('sekolah') || q.includes('school') || q.includes('wikrama') || q.includes('fajar')) {
    if (lang === 'en') {
      return `Fajar Kusuma is a Software Engineering student at SMK Wikrama Bogor passionate about turning ideas into intuitive digital products. He combines strong fullstack fundamentals with mobile engineering and loves clean code architecture.`;
    }
    return `Fajar Kusuma adalah siswa jurusan Rekayasa Perangkat Lunak (RPL) di SMK Wikrama Bogor. Fajar berfokus pada pengembangan produk web dan mobile nyata dengan arsitektur kode yang rapi, UI/UX interaktif, dan performa tinggi.`;
  }

  // Default polite response
  if (lang === 'en') {
    return `Thank you for reaching out! Fajar is a Fullstack & Mobile Developer skilled in React, Next.js, Laravel, and Flutter. You can explore his projects, download mobile APKs, or contact him directly via the WhatsApp tab above. What else would you like to know about Fajar?`;
  }
  return `Terima kasih telah bertanya! Fajar adalah Fullstack & Mobile Developer yang menguasai React, Next.js, Laravel, dan Flutter. Anda bisa melihat proyeknya di portofolio ini, mengunduh file APK mobile, atau langsung chat Fajar via tab WhatsApp di atas. Ada hal spesifik lain yang ingin Anda ketahui?`;
};

/**
 * Ask Google Gemini API with fallback to local knowledge engine
 */
export const askGeminiAssistant = async (
  query: string,
  history: ChatMessage[],
  lang: Language
): Promise<string> => {
  const apiKey = (import.meta.env.VITE_GEMINI_API_KEY || '').trim();

  // If no Gemini API key is configured, seamlessly use local knowledge engine
  if (!apiKey) {
    return generateLocalAssistantReply(query, lang);
  }

  try {
    // Format conversation history for Gemini API (up to last 6 messages)
    const recentHistory = history
      .filter(m => m.id !== 'msg-welcome')
      .slice(-6);

    const contents = [
      ...recentHistory.map(m => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      })),
      {
        role: 'user',
        parts: [{ text: query }]
      }
    ];

    // Primary: Gemini 2.0 Flash (high speed, generous free tier)
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: FAJAR_SYSTEM_INSTRUCTION }]
        },
        contents,
        generationConfig: {
          temperature: 0.65,
          maxOutputTokens: 600
        }
      })
    });

    if (!res.ok) {
      console.warn(`[Gemini API] HTTP ${res.status}: ${res.statusText}. Falling back to local engine.`);
      return generateLocalAssistantReply(query, lang);
    }

    const data = await res.json();
    const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (candidateText && typeof candidateText === 'string') {
      return candidateText.trim();
    }

    return generateLocalAssistantReply(query, lang);
  } catch (err) {
    console.warn('[Gemini API] Network/execution error, falling back to local engine:', err);
    return generateLocalAssistantReply(query, lang);
  }
};
