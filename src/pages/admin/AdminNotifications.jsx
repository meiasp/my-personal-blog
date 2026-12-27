import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MessageCircle, Heart, UserPlus, FileText, Bell, CheckCheck, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getNotifications, saveNotifications } from "@/lib/notificationStorage";

// ไอคอนของแต่ละประเภท (type → component)
const typeIcons = {
  comment: MessageCircle,
  like: Heart,
  user: UserPlus,
  draft: FileText,
};

// แปลงวันเวลา ISO เป็นภาษาไทยอ่านง่าย เช่น "25 ธ.ค. 14:20"
function formatTime(iso) {
  return new Date(iso).toLocaleString("th-TH", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Requirement #11: ดูรายการแจ้งเตือน + กดแล้วไปหน้าที่เกี่ยวข้อง
export default function AdminNotifications() {
  const navigate = useNavigate();

  // อยู่ใน state เพราะกดแล้วสถานะ "อ่านแล้ว" ต้องเปลี่ยนบนจอทันที
  const [notifications, setNotifications] = useState(getNotifications());

  // เรียงใหม่สุดขึ้นก่อน (copy ด้วย [...] ก่อน sort เพราะ sort แก้ array เดิม)
  const sorted = [...notifications].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const unreadCount = notifications.filter((n) => !n.read).length;

  // อัปเดตทั้งจอ (state) และ localStorage ในที่เดียว
  function update(newList) {
    setNotifications(newList);
    saveNotifications(newList);
  }

  // กดรายการ: ทำเครื่องหมายว่าอ่านแล้ว (.map เปลี่ยนแค่อันที่ id ตรง) แล้วพาไปหน้าที่เกี่ยวข้อง
  function handleOpen(item) {
    update(notifications.map((n) => (n.id === item.id ? { ...n, read: true } : n)));
    navigate(item.link);
  }

  // อ่านทั้งหมด: ทุกอันเป็น read: true
  function handleReadAll() {
    update(notifications.map((n) => ({ ...n, read: true })));
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">การแจ้งเตือน</h1>
          <p className="text-muted-foreground">
            {unreadCount > 0 ? `ยังไม่ได้อ่าน ${unreadCount} รายการ` : "อ่านครบทุกรายการแล้ว"}
          </p>
        </div>
        <Button variant="outline" className="bg-background" onClick={handleReadAll} disabled={unreadCount === 0}>
          <CheckCheck /> อ่านทั้งหมด
        </Button>
      </div>

      {sorted.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed p-12 text-muted-foreground">
          <Bell className="size-8" />
          ยังไม่มีการแจ้งเตือน
        </div>
      ) : (
        <ul className="overflow-hidden rounded-xl border bg-background">
          {sorted.map((item) => {
            const Icon = typeIcons[item.type] || Bell;
            return (
              <li key={item.id} className="border-b last:border-b-0">
                {/* ทั้งแถวเป็นปุ่ม: กดแล้ว handleOpen (อ่านแล้ว + ไปหน้าที่เกี่ยวข้อง) */}
                <button
                  type="button"
                  onClick={() => handleOpen(item)}
                  className={cn(
                    "flex w-full items-start gap-4 px-5 py-4 text-left transition-colors hover:bg-muted",
                    !item.read && "bg-accent/40" // ยังไม่อ่าน = พื้นชมพูอ่อน
                  )}
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-primary-strong">
                    <Icon className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={cn("block text-sm", !item.read && "font-medium")}>{item.message}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">{formatTime(item.createdAt)}</span>
                  </span>
                  {/* จุดชมพู = ยังไม่อ่าน (มีข้อความซ่อนสำหรับ screen reader) */}
                  {!item.read && (
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary">
                      <span className="sr-only">ยังไม่ได้อ่าน</span>
                    </span>
                  )}
                  <ChevronRight className="mt-1 size-4 shrink-0 text-muted-foreground" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
