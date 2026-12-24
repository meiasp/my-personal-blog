import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { artists } from "@/data/artists";
import { assets } from "@/data/assets";

const sizes = {
  sm: { avatar: "size-4", name: "text-xs" },
  md: { avatar: "size-6", name: "text-base font-regular" },
};

export default function ArtistLabel({ artistId, size = "sm" }) {
  // หานักวาดจาก id
  const artist = artists.find((a) => a.id === artistId);

  // ถ้าไม่เจอ (เช่น asset ไม่มี artistId) ไม่ต้องแสดงอะไร
  if (!artist) return null;

  const style = sizes[size];

  return (
    <div className="flex items-center gap-2">
      <Avatar className={style.avatar}>
        <AvatarImage src={artist.avatar} alt={artist.name} />
        {/* ถ้ารูปโหลดไม่ขึ้น: แสดงตัวอักษรแรกของชื่อแทน */}
        <AvatarFallback className="bg-accent text-primary-strong">
          {artist.name[0].toUpperCase()}
        </AvatarFallback>
      </Avatar>
      <span className={`${style.name} text-muted-foreground`}>{artist.name}</span>
    </div>
  );
}
