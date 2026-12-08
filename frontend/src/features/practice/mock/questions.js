/**
 * โจทย์ตัวอย่าง (ตาม spec ฝึกทบทวน ข้อ 7)
 * vocabId ใช้เชื่อมกับปุ่ม ♥ และระบบ progress
 * TODO(practice): สุ่มโจทย์จากคำที่ผู้ใช้เรียนแล้ว / ตอบผิดบ่อย
 */
const CHOICES = ['สวัสดี', 'ขอบคุณ', 'ขอโทษ'];

export const PRACTICE_QUESTIONS = [
  { vocabId: 'V001', th: 'สวัสดี', choices: CHOICES, answer: 0 },
  { vocabId: 'V002', th: 'ขอบคุณ', choices: CHOICES, answer: 1 },
  { vocabId: 'V003', th: 'ขอโทษ', choices: CHOICES, answer: 2 },
];
