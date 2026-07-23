import Link from "next/link";
import Image from "next/image";

export default function ContentCard({
  href,
  title,
  description,
  imageUrl,
  eyebrow,
}: {
  href: string;
  title: string;
  description?: string;
  imageUrl?: string;
  eyebrow?: string;
}) {
  return (
    <Link href={href} className="card-hfi overflow-hidden flex flex-col group focus-ring">
      <div className="relative h-40 w-full bg-hfi-green-100">
        {imageUrl ? (
          <Image src={imageUrl} alt="" fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-hfi-green-500 font-display text-2xl">HFI</div>
        )}
      </div>
      <div className="p-5 flex-1 flex flex-col">
        {eyebrow && <p className="text-xs font-semibold uppercase tracking-wide text-hfi-orange-500 mb-1">{eyebrow}</p>}
        <h3 className="font-display font-semibold text-lg text-hfi-green-700 mb-2">{title}</h3>
        {description && <p className="text-sm text-gray-600 line-clamp-3">{description}</p>}
      </div>
    </Link>
  );
}
