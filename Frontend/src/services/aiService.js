import { api } from "@/services/api";

export async function chatWithWaiter(messages) {
  return await api.post("/api/ai/chat", { messages });
}

export async function recommendMenu(query) {
  const data = await api.post("/api/ai/recommend", { query });

  return {
    parsed_preferences: data?.parsed_preferences || {
      likes: [],
      dislikes: [],
      allergies: [],
      diet: [],
      avoid_ingredients: []
    },
    recommended_items: Array.isArray(data?.recommended_items) ? data.recommended_items : [],
    avoid_items: Array.isArray(data?.avoid_items) ? data.avoid_items : []
  };
}

const summaryText = {
  "en-US": {
    intro: "Here is your food recommendation summary.",
    likes: (value) => `You said you like ${value}.`,
    likesEmpty: "No likes were detected.",
    allergies: (value) => `You should avoid ${value}.`,
    allergiesEmpty: "No allergies were detected.",
    recommended: (value) => `Recommended items are ${value}.`,
    recommendedEmpty: "No recommended items were found.",
    avoid: (value) => `Items to avoid are ${value}.`,
    avoidEmpty: "No avoid items were found."
  },
  "vi-VN": {
    intro: "Day la tom tat goi y mon an cua ban.",
    likes: (value) => `Ban da noi rang ban thich ${value}.`,
    likesEmpty: "Chua nhan duoc mon yeu thich nao.",
    allergies: (value) => `Ban nen tranh ${value}.`,
    allergiesEmpty: "Chua nhan duoc thong tin di ung.",
    recommended: (value) => `Cac mon duoc goi y la ${value}.`,
    recommendedEmpty: "Chua co mon goi y phu hop.",
    avoid: (value) => `Cac mon nen tranh la ${value}.`,
    avoidEmpty: "Khong co mon can tranh them."
  },
  "zh-CN": {
    intro: "Zhe shi nin de cai pin tui jian zong jie.",
    likes: (value) => `Nin shuo nin xi huan ${value}.`,
    likesEmpty: "Mei you shi bie dao xi hao xin xi.",
    allergies: (value) => `Nin yinggai bimian ${value}.`,
    allergiesEmpty: "Mei you shi bie dao guomin xin xi.",
    recommended: (value) => `Tui jian de cai pin shi ${value}.`,
    recommendedEmpty: "Hai mei you he shi de tui jian cai pin.",
    avoid: (value) => `Xuyao bimian de cai pin shi ${value}.`,
    avoidEmpty: "Mei you ewai xuyao bimian de cai pin."
  },
  "es-CL": {
    intro: "Aqui esta tu resumen de recomendacion de comida.",
    likes: (value) => `Dijiste que te gusta ${value}.`,
    likesEmpty: "No se detectaron gustos.",
    allergies: (value) => `Deberias evitar ${value}.`,
    allergiesEmpty: "No se detectaron alergias.",
    recommended: (value) => `Los platos recomendados son ${value}.`,
    recommendedEmpty: "No se encontraron platos recomendados.",
    avoid: (value) => `Los platos que deberias evitar son ${value}.`,
    avoidEmpty: "No se encontraron platos para evitar."
  }
};

export function createRecommendationSummary(result, language = "en-US") {
  if (!result) {
    return "";
  }

  const content = summaryText[language] || summaryText["en-US"];

  const likes = result.parsed_preferences?.likes?.join(", ");
  const allergies = result.parsed_preferences?.allergies?.join(", ");
  const recommended = result.recommended_items?.map((item) => item.name).join(", ");
  const avoid = result.avoid_items?.map((item) => item.name).join(", ");

  const summaryParts = [
    content.intro,
    likes ? content.likes(likes) : content.likesEmpty,
    allergies ? content.allergies(allergies) : content.allergiesEmpty,
    recommended ? content.recommended(recommended) : content.recommendedEmpty,
    avoid ? content.avoid(avoid) : content.avoidEmpty
  ];

  return summaryParts.join(" ");
}
