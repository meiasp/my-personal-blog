// การแจ้งเตือนตัวอย่างของหน้า admin (ระบบจริงจะมาจากหลังบ้าน)
// type: comment | like | user | draft  → ใช้เลือกไอคอน
// link: หน้าที่เกี่ยวข้อง (กดแล้วพาไป)
// createdAt: วันเวลาแบบ ISO
export const notifications = [
  {
    id: 1,
    type: "comment",
    message: 'มะลิ แสดงความคิดเห็นในบทความ "การเลือกใช้สีให้ภาพดูมีมิติ"',
    link: "/explore/articles/1",
    createdAt: "2026-12-25T14:20:00",
    read: false,
  },
  {
    id: 2,
    type: "like",
    message: 'บทความ "รีวิว iPad สำหรับนักวาดดิจิทัล" ได้รับ 50 ถูกใจใหม่',
    link: "/explore/articles/3",
    createdAt: "2026-12-25T09:05:00",
    read: false,
  },
  {
    id: 3,
    type: "user",
    message: "มีสมาชิกใหม่สมัครเข้ามา 3 คนในวันนี้",
    link: "/admin/profile",
    createdAt: "2026-12-24T18:40:00",
    read: false,
  },
  {
    id: 4,
    type: "draft",
    message: "คุณมีบทความฉบับร่างที่ยังไม่ได้เผยแพร่",
    link: "/admin/articles",
    createdAt: "2026-12-23T11:15:00",
    read: true,
  },
  {
    id: 5,
    type: "comment",
    message: 'เคน แสดงความคิดเห็นในบทความ "เบื้องหลังการสร้าง Character Design"',
    link: "/explore/articles/5",
    createdAt: "2026-12-22T20:30:00",
    read: true,
  },
];
