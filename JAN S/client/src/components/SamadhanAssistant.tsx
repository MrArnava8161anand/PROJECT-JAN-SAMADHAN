import { useState } from "react";
import { Bot, Loader2, Send, Sparkles } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/contexts/LanguageContext";

export function SamadhanAssistant() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [sessionId, setSessionId] = useState<number>();
  const { language, isHindi, t } = useLanguage();
  const [messages, setMessages] = useState([{ role: "assistant", text: isHindi ? "नमस्ते। मैं समस्या रिपोर्ट करने, योजनाएं समझने और शोध व कार्यान्वयन साझेदार खोजने में मदद कर सकता हूं।" : "Namaste. I can help you report a problem, explore schemes, or find research and implementation partners." }]);
  const ask = trpc.ai.ask.useMutation();
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!question.trim() || ask.isPending) return;
    const q = question.trim();
    setQuestion("");
    setMessages(prev => [...prev, { role: "user", text: q }]);
    try {
      const result = await ask.mutateAsync({ question: q, language, sessionId });
      setSessionId(result.sessionId);
      setMessages(prev => [...prev, { role: "assistant", text: result.answer }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", text: isHindi ? "अभी उत्तर नहीं मिल सका। रिपोर्टिंग गाइड या प्लेटफॉर्म खोज का उपयोग करें।" : "I’m unable to answer right now. Try the reporting guide or search the platform." }]);
    }
  };
  return <div className="fixed bottom-5 right-5 z-50">
    <button onClick={() => setOpen(value => !value)} className="flex h-14 w-14 items-center justify-center rounded-full bg-[#c66a32] text-white shadow-xl shadow-[#c66a32]/25 transition-transform hover:scale-105" aria-label="Open Samadhan AI"><Bot className="h-6 w-6" /></button>
    {open ? <div className="absolute bottom-16 right-0 flex h-[480px] w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-[#dfe7dc] bg-white shadow-2xl">
      <div className="bg-[#123d2f] p-5 text-[#e7f0e2]"><div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#315f4a]"><Sparkles className="h-5 w-5 text-[#e0a13b]" /></div><div><div className="font-black">Samadhan AI</div><div className="text-xs text-[#b9ccb9]">{isHindi ? "प्लेटफॉर्म गाइड • केवल सलाह" : "Platform guide • advisory only"}</div></div></div></div>
      <div className="flex-1 space-y-3 overflow-y-auto bg-[#f7faf5] p-4">{messages.map((message, index) => <div key={index} className={`max-w-[86%] rounded-2xl px-3 py-2.5 text-sm leading-6 ${message.role === "assistant" ? "bg-white text-[#557261] shadow-sm" : "ml-auto bg-[#d8ead2] text-[#315846]"}`}>{message.text}</div>)}{ask.isPending ? <div className="flex max-w-[70%] items-center gap-2 rounded-2xl bg-white px-3 py-2.5 text-sm text-[#81988a]"><Loader2 className="h-3.5 w-3.5 animate-spin" />Thinking…</div> : null}</div>
      <form onSubmit={submit} className="flex gap-2 border-t border-[#e4ebe1] bg-white p-3"><Input value={question} onChange={event => setQuestion(event.target.value)} placeholder={isHindi ? "रिपोर्ट या योजनाओं के बारे में पूछें…" : "Ask about reporting or schemes…"} className="h-10 border-[#d4e0d3] text-sm" /><Button type="submit" size="icon" className="h-10 w-10 shrink-0 rounded-full bg-[#c66a32] text-white" aria-label={t("openAssistant")}><Send className="h-4 w-4" /></Button></form>
    </div> : null}
  </div>;
}
