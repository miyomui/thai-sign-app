const shuffle = (items) => {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/**
 * สร้างโจทย์จากคำศัพท์ของหมวดหนึ่ง
 * - ตัวเลือกเป็นคำไทยทั้งหมด (ไม่มีภาษาอังกฤษ)
 * - ตัวหลอกมาจากหมวดเดียวกัน เพื่อให้ต้องสังเกตท่าจริงๆ
 * คืนค่า [{ word, choices: string[], answer: number }]
 */
export function buildQuestions(words, count) {
  return shuffle(words)
    .slice(0, count)
    .map((word) => {
      const distractors = shuffle(words.filter((w) => w.id !== word.id))
        .slice(0, 3)
        .map((w) => w.th);
      const choices = shuffle([word.th, ...distractors]);
      return { word, choices, answer: choices.indexOf(word.th) };
    });
}
