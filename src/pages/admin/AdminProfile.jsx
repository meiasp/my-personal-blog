import { useState } from "react";
import { Mail, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import ProfileInfoCard from "@/components/ProfileInfoCard";

export default function AdminProfile() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("currentUser")));
  const name = user?.name || "Admin";

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-2 font-display text-3xl font-bold">โปรไฟล์</h1>
      <p className="mb-8 text-muted-foreground">ดูและแก้ไขข้อมูลส่วนตัวของคุณ</p>

      <div className="flex flex-col gap-6">
        <Card>
          <CardContent className="flex items-center gap-5">
            <Avatar className="size-20">
              <AvatarImage src={user?.avatar} alt={name} className="object-cover" />
              <AvatarFallback className="bg-accent text-2xl font-medium text-primary-strong">
                {name[0].toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate font-display text-xl font-bold">{name}</p>
              <p className="flex items-center gap-1.5 truncate text-sm text-muted-foreground">
                <Mail className="size-3.5" /> {user?.email}
              </p>
              <Badge className="mt-2 border-transparent bg-accent text-primary-strong">
                <ShieldCheck /> ผู้ดูแลระบบ
              </Badge>
              {user?.bio && <p className="mt-3 text-sm text-muted-foreground">{user.bio}</p>}
            </div>
          </CardContent>
        </Card>

        <ProfileInfoCard onSaved={setUser} />
      </div>
    </div>
  );
}
