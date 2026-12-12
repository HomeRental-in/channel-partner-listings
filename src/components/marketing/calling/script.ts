/** Words of the sample call on /ai-calling. Fictional buyer and firm; the property is the public /sample listing. */
export type Lang = "hinglish" | "english";
export type Line = { who: "agent" | "buyer"; text: string };
export type ReplyId = "details" | "price" | "busy";
type Reply = { id: ReplyId; label: string; answer: string };
type Script = { opening: Line[]; replies: Reply[] };

export const SAMPLE_BUYER = "Rahul";
export const SAMPLE_PROPERTY = { title: "4 BHK Villa, Golf Course Extension", price: "₹7.85 Cr", photo: "/sample/01-villa-pool.jpg" };

export const SCRIPTS: Record<Lang, Script> = {
  hinglish: {
    opening: [
      { who: "agent", text: "Hello Rahul ji, Golf Course Extension ke villa ke baare mein baat karni thi. Do minute hain?" },
      { who: "buyer", text: "Haan, boliye." },
      { who: "agent", text: "4 BHK hai, private pool ke saath, ready to move." },
    ],
    replies: [
      { id: "details", label: "Details bhej do", answer: "Ji, abhi WhatsApp par bhej raha hoon." },
      { id: "price", label: "Price kya hai?", answer: "₹7.85 crore, registry alag. Details bhej doon?" },
      { id: "busy", label: "Abhi busy hoon", answer: "Koi baat nahi. Details WhatsApp kar doon, aaram se dekh lijiye?" },
    ],
  },
  english: {
    opening: [
      { who: "agent", text: "Hello Rahul, I'm calling about the villa on Golf Course Extension. Is this a good time?" },
      { who: "buyer", text: "Yes, go ahead." },
      { who: "agent", text: "It's a 4 BHK with a private pool, ready to move in." },
    ],
    replies: [
      { id: "details", label: "Send me the details", answer: "Sure, sending them on WhatsApp now." },
      { id: "price", label: "What's the price?", answer: "₹7.85 crore, with registry extra. Shall I send the details?" },
      { id: "busy", label: "I'm busy now", answer: "No problem. Shall I send the details to look at later?" },
    ],
  },
};
