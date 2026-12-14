import Link from "next/link";
import Image from "next/image";

export default function BusinessCard({ business }) {
  return (
    <Link
      href={`/business/${business.slug}`}
      className="flex flex-col overflow-hidden rounded-xl border  bg-white hover:border-brand-accent"
    >
     
      {business.image && (
        <div className="relative aspect-3/2 w-full">
          <Image
            src={business.image}
            alt={business.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        </div>
      )}

      <div className="flex flex-col gap-3 p-4">
       
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold text-ink">{business.name}</h3>
            <p className="text-sm text-muted">
              {business.category} · {business.area}
            </p>
          </div>
          <span className="whitespace-nowrap rounded-full bg-brand-light px-2 py-1 text-xs font-semibold text-brand-dark">
            ✓ Registered
          </span>
        </div>

       
        <p className="text-sm text-ink">{business.description}</p>

        
        <ul className="flex flex-wrap gap-2">
          {business.languages.map((language) => (
            <li
              key={language}
              className="rounded-full border border-line px-2 py-0.5 text-xs text-muted"
            >
              {language}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}