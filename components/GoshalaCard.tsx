import Image from "next/image";
import Link from "next/link";
import { Goshala } from "@/data/goshalas";

interface Props {
  goshala: Goshala;
}

export default function GoshalaCard({ goshala }: Props) {
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-earth-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col">
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={goshala.image}
          alt={goshala.name}
          fill
          className="object-cover transition-transform duration-500 hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <p className="text-xs font-semibold text-sage-600 tracking-widest uppercase mb-1.5">
          {goshala.area}, Hyderabad
        </p>
        <h3 className="font-serif text-lg font-semibold text-gray-900 leading-snug mb-2">
          {goshala.name}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-5 flex-1">
          {goshala.shortDescription}
        </p>
        <Link
          href={`/goshalas/${goshala.slug}`}
          className="inline-flex items-center justify-center w-full px-4 py-2.5 border-2 border-sage-600 text-sage-600 rounded-md text-sm font-medium tracking-wide transition-colors hover:bg-sage-600 hover:text-white"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
