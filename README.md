# Multilingual AI Stadium Assistant for Fans (MetLife Stadium - FIFA World Cup 2026 Theme)

An AI-driven, real-time, multilingual fan assistance platform designed to resolve stadium-scale transit, accessibility, crowd, and sustainability challenges during high-attendance events.

Built with a custom **Bento Grid** responsive user interface, the system operates as a smart concierge that fans can converse with in any language. It draws from a grounded, operations-controlled knowledge base to output reliable, context-aware instructions.

---

## 🎖️ Challenge Pillars Addressed

This project is meticulously aligned with the **7 Core Pillars of Modern Tournament Operations**. The table below maps each pillar to its corresponding visual feature, functional implementation, and codebase file:

| Challenge Pillar | UI/Visual Implementation | Backend/Logic Implementation | File & Code Reference |
| :--- | :--- | :--- | :--- |
| **1. Multilingual Support** | Instant language-preserving chat console with stylized status bubbles. | Automatic language detection in Gemini API system instruction and fallbacks. | `server.ts` (Rules 1 & 8), `src/App.tsx` (Chat Panel) |
| **2. Accessibility-First Routing** | Visual indicators for wheelchair-friendly facilities (Gates, Restrooms). | Grounded recommendations prioritizing stair-free, ramp-centric, or lift-assisted paths. | `server.ts` (Rule 3), `src/types.ts` (`AccessibilityRoute`) |
| **3. Crowd Control & Detours** | Real-time "High", "Medium", and "Low" congestion alerts on the main dashboard. | Crowd density avoidance rule: proactively steers fans away from congested zones to open alternatives. | `server.ts` (Rules 4, 5 & 8), `src/data/stadium-data.json` |
| **4. Transportation & Transit** | Transit Hub board displaying live statuses and queue minutes for trains, shuttles, and rideshares. | System instruction rules giving transit times, walking estimates, and transit-specific detours. | `server.ts` (Rule 6), `src/App.tsx` (Transit Widget) |
| **5. Sustainability (Green Stadium)** | Interactive "Eco Sustainability Hub" featuring water bottle refills and recycling stops. | Rules recommending Eco-Station recycling bins and filtered water bottle refill locations. | `server.ts` (Rule 7), `src/data/stadium-data.json` |
| **6. Security & Baggage Regulations** | A clear "Matchday Security Notice" box displaying official rules (e.g. clear bags only). | System rules enforcing 3-hour prior open schedule and bag guidelines in general gates responses. | `server.ts` (Rule 9), `src/App.tsx` (Security Panel) |
| **7. Real-Time Operations Update** | "Operations Cockpit" module enabling staff to toggle congestion, gate closures, and status variables instantly. | Interactive POST `/api/stadium-data` endpoint with live schema and cache updates. | `server.ts` (Endpoint 2), `src/stadium-db.ts`, `src/App.tsx` |

---

## 💬 Example Conversations (Live Grounded Demos)

Below are three typical, real-world conversation scenarios demonstrating how the system processes user queries, applies grounding restrictions, and executes proactive operational decisions:

### Scenario A: Multilingual & Proactive Operational Alert (Hindi Chat)
* **Fan Query**: `मुझे नजदीकी वॉशरूम कहाँ मिलेगा? और क्या गेट 2 खुला है?` (Where will I find the nearest washroom? And is Gate 2 open?)
* **Assistant Response**:
  > मेटलाइफ स्टेडियम में वर्तमान शौचालय (Restrooms) की स्थिति निम्नलिखित है:
  >
  > 1. **शौचालय सेक्शन 105**: **LOW** (प्रकीक्षा समय: ~1 मिनट) 🟢 *शानदार विकल्प! यह व्हीलचेयर अनुकूल है।*
  > 2. **शौचालय सेक्शन 135**: **MEDIUM** (प्रतीक्षा समय: ~5 मिनट) 🟡 *यह व्हीलचेयर अनुकूल है।*
  > 3. **शौचालय सेक्शन 122**: **HIGH** (प्रतीक्षा समय: ~12 मिनट) 🔴 *अत्यधिक भीड़! (ध्यान दें: यह केवल सीढ़ियों के माध्यम से पहुँचा जा सकता है, व्हीलचेयर अनुकूल नहीं है)।*
  >
  > **प्रवेश द्वार की जानकारी**:
  > * **गेट 2 (Verizon Gate)** वर्तमान में खुला है परंतु वहां **अत्यधिक भीड़ (HIGH)** है और वर्तमान कतार समय **25 मिनट** है। कतारों से बचने के लिए, हम आपको पास के **गेट 1 (Bud Light Gate)** का उपयोग करने की सलाह देते हैं जहाँ कोई भीड़ नहीं है (कतार समय: 2 मिनट)।
  >
  > ⚠️ **सक्रिय संचालन चेतावनी (Proactive Courtesy Alert)**:
  > * **गेट 3 (Pepsi Gate)** वर्तमान में **अस्थायी रूप से बंद (CLOSED)** है। यदि आप उस ओर जा रहे थे, तो कृपया गेट 4 पर जाएं।
  > * **NJ Transit Train Station** पर वर्तमान में अत्यधिक भीड़ है और 35 मिनट की प्रतीक्षा सूची है।

### Scenario B: Accessibility-First Routing (Wheelchair User)
* **Fan Query**: `I am in a wheelchair, how do I get to my seat in Section 112 from Gate 4?`
* **Assistant Response**:
  > Welcome to MetLife Stadium! Since you are using a wheelchair, we recommend avoiding the standard staircases. Here is your optimal, stair-free accessible route from **Gate 4**:
  > 
  > * **Use the Main South Ramp**: Located safely between **Gate 4** and **Section 128**. This ramp has a gentle incline and is fully stair-free, leading directly down to the lower tier concourse.
  > * **Concourse Navigation**: Once on the lower concourse, proceed clockwise towards Section 112. The ground is level and completely paved.
  > * **Alternative Option**: If you need to access higher tier suites or club seating, please proceed clockwise further to the **West Concourse Elevators** located inside Gate 2 (Verizon Gate), which services Levels 1, 2, and 3.
  > * **Accessible Toilets**: If you need a restroom along the way, we highly recommend the **All-Gender/Family restroom at Section 105** (low crowd, fully accessible, 1-minute wait). Avoid the Section 122 restroom as it is stairs-only.
  > * **Medical Aid**: If you require physical assistance or transit, **First Aid Station A** is located on level ground behind Section 110 (next to Elevators 1 & 2), staffed by certified EMTs.

### Scenario C: Proactive Sustainability & Crowd Detour
* **Fan Query**: `I'm thirsty, is there a place to get water and throw away my cup?`
* **Assistant Response**:
  > We support green stadium initiatives! Here is how you can quench your thirst sustainably while avoiding long lines:
  > 
  > * **Eco Water Bottle Refill Station**: Walk over to **Section 105** or **Section 117**. We offer **free chilled filtered water** for reusable bottles. 
  > * **Eco-Station Recycling Hubs**: Bins for recycling your cups, bottles, and composting food waste are located right beside the water stations near **Section 117** and **Section 131**.
  > 
  > ⚠️ **Proactive Operational Detour Alert**:
  > * If you are near Section 131, please note that the **Global Halal Kitchen** food stall is currently experiencing **HIGH** crowd density (18-minute wait). For a quicker snack or drink, we recommend visiting **Verde Organic & Vegetarian** near Section 117, which currently has a **LOW** crowd density (2-minute wait).

---

## 🛠️ Technical Stack & Operational Guidelines

- **Frontend**: React (with Vite, Tailwind CSS, Lucide icons, and Framer Motion)
- **Backend**: Express (with typescript, tsx execution, and `@google/genai` model integration)
- **Database/Persistence**: Strict JSON schemas with an **in-memory cached database manager** (`src/stadium-db.ts`) for high performance.
- **Formulas & Verification**: Tested via `npm test` (`src/test-api.ts`) for complete runtime logic correctness.

---

## ⚙️ Setup and Installation

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create your environment variables file:
   ```bash
   cp .env.example .env
   ```
3. Run the development server (runs Express API backend on port 3000, hot-mounting Vite client):
   ```bash
   npm run dev
   ```
4. Run the automated testing suite:
   ```bash
   npm test
   ```
5. Build the application for production:
   ```bash
   npm run build
   ```
