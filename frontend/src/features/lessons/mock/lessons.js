/**
 * รายการบทเรียนตัวอย่าง (ตาม spec บทเรียน ข้อ 2.2)
 * categoryId = หมวดคำศัพท์ที่ใช้เป็นเนื้อหาของบท (ชั่วคราว จนกว่าจะมีตาราง lesson_vocab)
 * percent = ความก้าวหน้าตัวอย่าง
 * TODO(lessons): โหลดจากตาราง lessons + lesson_vocab และคำนวณ % จาก progress
 */
export const LESSONS = [
  { id: '01', title: 'การทักทาย', tag: 'การทักทาย', categoryId: 'greeting', percent: 80 },
  { id: '02', title: 'ครอบครัว', tag: 'ครอบครัว', categoryId: 'family', percent: 40 },
  { id: '03', title: 'อาหารและเครื่องดื่ม', tag: 'อาหาร', categoryId: 'food', percent: 100 },
  { id: '04', title: 'โรงเรียน/การเรียน', tag: 'โรงเรียน', categoryId: 'travel', percent: 0 },
  { id: '05', title: 'การเดินทาง', tag: 'การเดินทาง', categoryId: 'travel', percent: 10 },
  { id: '06', title: 'การขอความช่วยเหลือ', tag: 'ขอความช่วยเหลือ', categoryId: 'greeting', percent: 0 },
];

/**
 * แบบฝึกหัดแนะนำ — เน้นท่ามือ ไม่ใช้การเลือกคำภาษาอังกฤษ
 * kind: sign-to-word (ดูท่า → เลือกคำไทย) | half-sign (ดูครึ่งแรกของท่า → เลือกคำไทย) | mimic (ดูคำ → ทำท่าเอง → ดูเฉลย)
 * categoryId = หมวดคำศัพท์ที่ใช้ออกข้อสอบ, from = ชื่อบทที่แนะนำ
 */
export const EXERCISES = [
  {
    id: 'sign-to-word',
    kind: 'sign-to-word',
    title: 'ดูท่าแล้วเลือกคำ',
    desc: 'ดูอวตารทำท่ามือ แล้วเลือกคำภาษาไทยที่ตรงกับท่านั้นจาก 4 ตัวเลือก',
    from: 'การทักทาย',
    categoryId: 'greeting',
    count: 5,
  },
  {
    id: 'mimic',
    kind: 'mimic',
    title: 'อ่านคำแล้วทำท่าเอง',
    desc: 'อ่านคำศัพท์ ลองทำท่ามือด้วยตัวเอง แล้วกดดูเฉลยจากอวตารเพื่อเปรียบเทียบ',
    from: 'ครอบครัว',
    categoryId: 'family',
    count: 5,
  },
  {
    id: 'half-sign',
    kind: 'half-sign',
    title: 'ทายท่าจากครึ่งแรก',
    desc: 'ดูท่ามือแค่ครึ่งแรกแบบช้าๆ แล้วทายว่าเป็นคำไหน ช่วยให้จำจุดเริ่มต้นของท่าได้แม่นขึ้น',
    from: 'อาหารและเครื่องดื่ม',
    categoryId: 'food',
    count: 5,
  },
];

export function findLesson(id) {
  return LESSONS.find((l) => l.id === id);
}
