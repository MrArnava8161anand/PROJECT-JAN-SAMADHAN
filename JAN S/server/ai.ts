import { invokeLLM } from "./_core/llm";

export type ProblemAnalysis = {
  category: string;
  subcategory: string;
  domain: string;
  subDomain: string;
  summary: string;
  rootCauses: string[];
  affectedPopulation: string;
  priority: "low" | "medium" | "high" | "critical";
  severity: number;
  expertise: string[];
  technologies: string[];
  researchAreas: string[];
  schemeKeywords: string[];
  implementationApproach: string[];
  confidence: number;
  reason: string;
};

function detectLanguage(text: string): "en" | "hi" | "mixed" {
  const hasHindi = /[\u0900-\u097F]/.test(text);
  const hasLatin = /[A-Za-z]/.test(text);
  return hasHindi && hasLatin ? "mixed" : hasHindi ? "hi" : "en";
}

const fallback = (title: string, description: string, category: string, subcategory: string, affectedPopulation?: number, affectedUnknown?: boolean): ProblemAnalysis => {
  const text = `${title} ${description}`.toLowerCase();
  const water = /water|drinking|well|irrigation|pipeline|handpump|पानी|जल|कुआं|नल/.test(text);
  const health = /health|clinic|medicine|maternal|diagnos|स्वास्थ्य|दवा|अस्पताल/.test(text);
  const agriculture = /crop|farm|seed|soil|irrigation|livestock|फसल|किसान|बीज|मिट्टी/.test(text);
  const resolvedCategory = category || (water ? "Water Management" : health ? "Healthcare" : agriculture ? "Agriculture" : "Public Service Delivery");
  const baseSeverity = water || health ? 4 : 3;
  const populationBoost = affectedPopulation && affectedPopulation >= 500 ? 1 : 0;
  const severity = Math.min(5, baseSeverity + populationBoost);
  const priority = severity >= 5 ? "critical" : water || health || severity >= 4 ? "high" : "medium";
  const reason = affectedUnknown ? "Essential-service impact is present, but the affected population is marked as uncertain; a human reviewer should validate scale and urgency." : populationBoost ? "The issue affects an essential service and may reach a significant number of residents; affected population is one input, not the sole decision." : water || health ? "The report appears to affect an essential service; human review should validate severity, duration, vulnerability and geographic scale." : "The report needs human validation of severity, urgency, vulnerability and the appropriate implementation pathway.";
  return {
    category: resolvedCategory,
    subcategory: subcategory || (water ? "Drinking water" : health ? "Healthcare access" : agriculture ? "Irrigation" : "Service accessibility"),
    domain: water ? "Rural infrastructure" : health ? "Public health" : agriculture ? "Agri-technology" : "Community services",
    subDomain: water ? "Water access, quality and maintenance" : health ? "Last-mile access and diagnostics" : agriculture ? "Resilient livelihoods" : "Local service delivery",
    summary: `Community-reported ${resolvedCategory.toLowerCase()} challenge requiring local validation, baseline evidence and a practical implementation pathway.`,
    rootCauses: water ? ["Infrastructure gaps or unreliable maintenance", "Distance to essential services", "Limited local monitoring data"] : ["Limited access or capacity", "Resource and coordination gaps", "Need for community-led validation"],
    affectedPopulation: affectedPopulation ? `Approximately ${affectedPopulation} people may be affected; verify during review.` : "The affected population should be confirmed during review.",
    priority,
    severity,
    expertise: water ? ["Civil Engineering", "Water Treatment", "GIS", "Community Operations"] : health ? ["Public Health", "Service Design", "Data Systems"] : ["Domain specialist", "Community engagement", "Implementation planning"],
    technologies: water ? ["Low-cost sensors", "GIS mapping", "Solar pumping", "Mobile reporting"] : ["Mobile data collection", "Open-source dashboards", "Field prototyping"],
    researchAreas: water ? ["Water quality", "Rural infrastructure", "Environmental engineering"] : ["Human-centered design", "Rural development", "Applied research"],
    schemeKeywords: water ? ["rural water", "drinking water", "water quality"] : [resolvedCategory.toLowerCase()],
    implementationApproach: ["Validate the issue with local officials and community representatives", "Collect baseline evidence and define a measurable target", "Match a research institution and implementation partner", "Pilot, field-test and document results"],
    confidence: 0.72,
    reason,
  };
};

export const buildLocalAnalysis = fallback;

export async function analyzeProblem(input: { title: string; description: string; category: string; subcategory: string; district: string; village?: string; affectedPopulation?: number; affectedPopulationUnknown?: boolean; language?: string }) {
  const base = fallback(input.title, input.description, input.category, input.subcategory, input.affectedPopulation, input.affectedPopulationUnknown);
  const language = input.language || detectLanguage(`${input.title} ${input.description}`);
  try {
    const response = await invokeLLM({
      messages: [
        { role: "system", content: `You are Samadhan AI, an explainable civic innovation analyst for Jharkhand. Understand English, Hindi and Hinglish. Return only structured JSON. Do not make government eligibility decisions, invent official facts, or claim an institution accepted a challenge. Priority is AI-assisted and must consider but never be determined by affected population. Explain the reason. Respond text fields in ${language === "hi" ? "Hindi" : language === "mixed" ? "clear Hindi with necessary English technical terms" : "English"}.` },
        { role: "user", content: `Analyze this community problem. Location: ${input.village || "unknown village"}, ${input.district}. Title: ${input.title}. Description: ${input.description}. User category: ${input.category}. User subcategory: ${input.subcategory}. Estimated affected population: ${input.affectedPopulationUnknown ? "unknown" : input.affectedPopulation ?? "not provided"}.` },
      ],
      response_format: { type: "json_schema", json_schema: { name: "samadhan_analysis", strict: true, schema: { type: "object", properties: { category: { type: "string" }, subcategory: { type: "string" }, domain: { type: "string" }, subDomain: { type: "string" }, summary: { type: "string" }, rootCauses: { type: "array", items: { type: "string" } }, affectedPopulation: { type: "string" }, priority: { type: "string", enum: ["low", "medium", "high", "critical"] }, severity: { type: "integer" }, expertise: { type: "array", items: { type: "string" } }, technologies: { type: "array", items: { type: "string" } }, researchAreas: { type: "array", items: { type: "string" } }, schemeKeywords: { type: "array", items: { type: "string" } }, implementationApproach: { type: "array", items: { type: "string" } }, confidence: { type: "number" }, reason: { type: "string" } }, required: ["category", "subcategory", "domain", "subDomain", "summary", "rootCauses", "affectedPopulation", "priority", "severity", "expertise", "technologies", "researchAreas", "schemeKeywords", "implementationApproach", "confidence", "reason"], additionalProperties: false } } },
      max_tokens: 1400,
    });
    const content = response.choices?.[0]?.message?.content;
    const parsed = typeof content === "string" ? JSON.parse(content) : null;
    return parsed ? { ...base, ...parsed, confidence: Number(parsed.confidence ?? base.confidence) } as ProblemAnalysis : base;
  } catch (error) {
    console.warn("[Samadhan AI] Falling back to local analysis:", error instanceof Error ? error.message : error);
    return base;
  }
}

export async function answerAssistant(question: string, context: string, language: "en" | "hi" = "en") {
  try {
    const response = await invokeLLM({ messages: [{ role: "system", content: `You are Samadhan AI, a concise bilingual-friendly knowledge assistant for JAN-SAMADHAN. Answer using only the provided platform context. For platform questions, cite record names or problem codes from the context. If verified information is not present, say exactly that you could not find verified information. Be clear that scheme eligibility and official details must be verified. Respond in ${language === "hi" ? "Hindi" : "English"}.` }, { role: "user", content: `Platform context:\n${context}\n\nQuestion: ${question}` }], max_tokens: 900 });
    const content = response.choices?.[0]?.message?.content;
    if (typeof content === "string") return content;
  } catch (error) { console.warn("[Samadhan AI] Assistant fallback:", error instanceof Error ? error.message : error); }
  if (language === "hi") {
    if (/report|problem|challenge|समस्या|रिपोर्ट/i.test(question)) return "समस्या दर्ज करने के लिए ‘समस्या रिपोर्ट करें’ चुनें, सरल शब्दों में विवरण लिखें, गांव और जिला जोड़ें और उपलब्ध प्रमाण अपलोड करें।";
    if (/scheme|yojana|government|योजना|सरकार/i.test(question)) return "‘मेरी योजनाएं’ में सलाहकारी मिलान देखें। पात्रता और आवेदन की वर्तमान जानकारी आधिकारिक स्रोत पर अवश्य सत्यापित करें।";
    if (/institution|university|research|संस्थान|विश्वविद्यालय|शोध/i.test(question)) return "शोध संस्थान निर्देशिका में सार्वजनिक प्रोफाइल और शोध क्षेत्र उपलब्ध हैं। संस्थान को चुनौती स्वीकार करने से पहले कोई स्वीकृति न मानें।";
    return "मैं समस्या रिपोर्ट करने, योजना सुझाव समझने, शोध साझेदार खोजने और समस्या की प्रगति जानने में सहायता कर सकता हूं।";
  }
  if (/report|problem|challenge/i.test(question)) return "Choose ‘Report a problem’, describe the issue in simple words, add the village and district, and upload evidence if available. You can use your current GPS location or select the location manually.";
  if (/scheme|yojana|government/i.test(question)) return "Explore My Schemes to see advisory matches. Scheme recommendations are AI-suggested; verify current eligibility and application details on the official source before acting.";
  if (/institution|university|research/i.test(question)) return "Research Institutions lists public profiles and research areas. A recommendation is not an acceptance; institutions must review and accept a challenge before a project starts.";
  return "I could not find verified information for this question. Try asking about a problem code, district, research area, startup capability, scheme, project stage, or measured impact.";
}
