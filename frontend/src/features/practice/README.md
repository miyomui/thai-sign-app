# features/practice — ฝึกทบทวน

**เจ้าของ:** Fern · **Route:** `/practice` · **Spec:** [docs/design/practice.md](../../../../docs/design/practice.md)

แสดงท่าภาษามือ (อวตาร) แล้วเลือกคำไทยที่ถูกจาก 3 ตัวเลือก → สรุปคะแนน

## โครงไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| `PracticePage.jsx` | หน้า `/practice` |
| `mock/questions.js` | โจทย์ตัวอย่าง 3 ข้อ |

ตรรกะแบบทดสอบ (ตอบ/ข้อถัดไป/คะแนน) อยู่ใน `features/quiz` — ใช้ร่วมกับบทเรียน

## เชื่อมกับ

avatar (แสดงท่า), quiz, progress (♥ และบันทึกผลด้วย `recordQuizResult`), sign-ai (อนาคต: โหมดทำท่าให้กล้องตรวจ)

## หมายเหตุ

- ท่าภาษามือยังเป็น placeholder จนกว่าจะมี Unity build (`VITE_AVATAR_URL`)
- ห้ามแสดงคำตอบในหน้าโจทย์ก่อนผู้ใช้ตอบ
