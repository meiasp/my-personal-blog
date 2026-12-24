import { toast } from "sonner";

export function handleCopyLink(){
    navigator.clipboard
      .writeText(window.location.href)
      .then(() => toast.success("คัดลอกลิงค์สำเร็จ!"))
      .catch(() => toast.error("คัดลอกไม่สำเร็จ ลองใหม่อีกครั้ง"));
  }