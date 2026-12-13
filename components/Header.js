import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-brand-light/40">
      <div className="flex flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-12">
       
        <Link href="/" className="group">
          <span className="block text-4xl font-bold tracking-tight text-brand-dark sm:text-5xl">
            Hemma i Sverige
          </span>
          <span className="mt-2 block text-base text-muted sm:text-lg">
            Trusted local businesses that speak your language
          </span>
        </Link>

        
        <nav aria-label="Main">
          <Link
            href="/suggest"
            className="inline-block rounded-lg bg-brand-dark px-5 py-3 font-semibold text-white hover:bg-brand"
          >
            Register your business
          </Link>
        </nav>
      </div>
    </header>
  );
}