import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-line bg-white">
      <div className=" flex  items-center justify-between px-4 py-3">
        
        <Link
          href="/#results" 
          className="flex items-center gap-2 text-lg font-bold text-gray-900"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white"
          >
            H
          </span>
          Hemma i Sverige
        </Link>

        
        <nav aria-label="Main" className="flex items-center gap-4">
          <Link
            href="/results"
            className="hidden text-gray-700 hover:text-brand sm:inline"
          >
            Browse
          </Link>
          <Link
            href="/suggest"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-white bg-brand … hover:bg-brand-dark  focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            Suggest a business
          </Link>
        </nav>
      </div>
    </header>
  );
}