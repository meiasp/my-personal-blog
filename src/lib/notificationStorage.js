import { notifications as defaultNotifications } from "@/data/notifications";

// อ่าน/เขียนการแจ้งเตือน: แบบเดียวกับ articleStorage.js ทุกอย่าง แค่เปลี่ยนชื่อ key
export function getNotifications() {
  const saved = localStorage.getItem("notifications");
  if (saved) return JSON.parse(saved);
  return defaultNotifications;
}

export function saveNotifications(notifications) {
  localStorage.setItem("notifications", JSON.stringify(notifications));
}
