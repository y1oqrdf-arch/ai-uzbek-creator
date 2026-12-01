const form = document.querySelector("#creator-form");
const topicInput = document.querySelector("#topic");
const results = document.querySelector("#results");
const emptyState = document.querySelector("#empty-state");
const copyButton = document.querySelector("#copy-all");

const toneText = {
  funny: {
    opener: "Bir tasavvur qil: {topic}… Lekin hammasi kutilmaganda kulgili tomonga o‘zgaradi!",
    middle: "Qahramon vaziyatni jiddiy hal qilmoqchi bo‘ladi, ammo har bir urinish yangi kulgili holatni keltirib chiqaradi.",
    ending: "Oxirida esa hammani hayron qoldiradigan hazilomuz burilish yuz beradi."
  },
  mystery: {
    opener: "Hamma narsa oddiy ko‘ringandi… toki {topic} sodir bo‘lmaguncha.",
    middle: "Mayda bir belgi sirning kalitiga aylanadi. Qahramon javob izlar ekan, yangi savollarga duch keladi.",
    ending: "Yakuniy kadrda kutilmagan ishora paydo bo‘ladi. Davomi keyingi videoda."
  },
  inspiring: {
    opener: "Ba’zan katta o‘zgarish bitta kichik fikrdan boshlanadi: {topic}.",
    middle: "Qahramon qiyinchiliklarga qaramay, maqsad sari izchil harakat qiladi.",
    ending: "Bugun boshlagan kichik qadaming ertangi katta natijang bo‘lishi mumkin."
  },
  educational: {
    opener: "Bugun {topic} haqida ko‘pchilik bilmaydigan bir muhim narsani bilib olamiz.",
    middle: "Avval asosiy tushunchani ko‘rib chiqamiz, keyin uni oddiy hayotiy misol bilan tushuntiramiz.",
    ending: "Esda tut: eng yaxshi natija ma’lumotni amalda qo‘llaganda keladi."
  }
};

function makeContent(topic, tone, duration, format) {
  const t = toneText[tone];
  const opener = t.opener.replaceAll("{topic}", topic);
  const script = `0–3 soniya: ${opener}\n\n${Math.round(duration * 0.2)}–${Math.round(duration * 0.75)} soniya: ${t.middle}\n\nYakun: ${t.ending}\n\nEslatma: ovoz, kadrlar va pauzalarni videong ritmiga mosla.`;
  const platform = format === "reels" ? "Instagram Reels" : format === "shorts" ? "YouTube Shorts" : "TikTok";
  const hook = `${topic}: buni oxirigacha ko‘rishga arziydi!`;
  const imagePrompt = `Vertical 9:16 composition for ${platform}. Visual scene about "${topic}". Clear main subject, expressive cinematic lighting, detailed background, polished social-media video still, no text, no watermark.`;
  const motionPrompt = `Animate the scene about "${topic}". Add subtle natural character movement, gentle camera push-in, realistic lighting changes and smooth transitions. Keep the main character consistent. Vertical 9:16.`;
  const hashtags = "#AIUzbekCreator #UzbekContent #Uzbekcha #Reels #Shorts #Kontent";
  return {script, hook, imagePrompt, motionPrompt, hashtags};
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const topic = topicInput.value.trim();
  if (!topic) return;
  const content = makeContent(topic, document.querySelector("#tone").value,
    Number(document.querySelector("#duration").value), document.querySelector("#format").value);
  for (const [key, value] of Object.entries(content)) {
    document.querySelector(`#${key === "imagePrompt" ? "image-prompt" : key === "motionPrompt" ? "motion-prompt" : key}`).textContent = value;
  }
  emptyState.hidden = true;
  results.hidden = false;
  copyButton.disabled = false;
});

copyButton.addEventListener("click", async () => {
  const text = [...results.querySelectorAll("article")].map(article =>
    `${article.querySelector("h3").textContent}\n${article.querySelector("p").textContent}`
  ).join("\n\n");
  try {
    await navigator.clipboard.writeText(text);
    copyButton.textContent = "Nusxalandi ✓";
    setTimeout(() => copyButton.textContent = "Nusxalash", 1600);
  } catch {
    copyButton.textContent = "Nusxalash ishlamadi";
  }
});
