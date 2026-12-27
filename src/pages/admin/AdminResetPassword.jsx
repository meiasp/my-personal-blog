import ChangePasswordCard from "@/components/ChangePasswordCard";

export default function AdminResetPassword() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-2 font-display text-3xl font-bold">เปลี่ยนรหัสผ่าน</h1>
      <p className="mb-8 text-muted-foreground">
        กรอกรหัสผ่านปัจจุบัน แล้วตั้งรหัสผ่านใหม่ ระบบจะถามยืนยันก่อนบันทึก
      </p>
      <ChangePasswordCard />
    </div>
  );
}
