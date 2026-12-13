import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="flex flex-col gap-2 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>Hemma i Sverige · Registered local businesses in Stockholm</p>
        <nav aria-label="Footer" className="flex gap-4">
          <Link href="/about" className="hover:underline  focus-visible:outline-white">
            How we verify
          </Link>
          <Link href="/suggest" className="hover:underline  focus-visible:outline-white">
            Register Your Business
          </Link>
        </nav>
      </div>
    </footer>
  );
}