import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { artists } from "@/data/artists";

// การ์ดข้อมูลผู้เขียน: รูป + "ผู้เขียน" + ชื่อ / เส้นคั่น / ประวัติ
// ใช้: <AuthorCard authorId={article.authorId} />
export default function AuthorCard({ authorId }) {
  const author = artists.find((a) => a.id === authorId);

  // ไม่เจอผู้เขียน: ไม่แสดงการ์ด
  if (!author) return null;

  return (
    <div className="rounded-2xl bg-muted p-6">
      {/* รูป + ชื่อ */}
      <div className="flex items-center gap-4">
        <Avatar className="size-14">
          <AvatarImage src={author.avatar} alt={author.name} />
          <AvatarFallback className="bg-accent text-lg text-primary-strong">
            {author.name[0].toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm text-muted-foreground">ผู้เขียน</p>
          <p className="font-display text-xl font-bold">{author.name}</p>
        </div>
      </div>

      {/* เส้นคั่น */}
      <hr className="my-5 border-border" />

      {/* ประวัติ */}
      <p className="leading-relaxed text-muted-foreground">{author.bio}</p>
    </div>
  );
}
