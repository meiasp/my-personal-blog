import AssetCard from "./AssetCard";
import { assets } from "@/data/assets";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

export default function AssetSection({ title, limit, carousel = false }) {
  const items = assets.slice(0,limit)
  return (
    <section className="mx-auto max-w-6xl px-6 pt-16">
      <h2 className="mb-6 font-display font-bold text-3xl leading-tight md:text-4xl">{title}</h2>
      {carousel ? (
      <Carousel opts={{ align: "start" }}>
        <CarouselContent className="px-1 py-2">
          {assets.slice(0, limit).map((asset) => (
            <CarouselItem key={asset.id} className="basis-[45%] sm:basis-1/3 lg:basis-1/4 xl:basis-1/5">
              <AssetCard asset={asset} />
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* ปุ่มลูกศร: แสดงเฉพาะจอใหญ่ (จอเล็กใช้นิ้วปัด/ลากแทน) */}
        <CarouselPrevious className="hidden lg:flex" />
        <CarouselNext className="hidden lg:flex" />
      </Carousel>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {items.map((asset) => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </div>
      )}
    </section>
  );
}
