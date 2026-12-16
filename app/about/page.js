import Link from "next/link";

export const metadata = {
  title: "About",
};

const steps = [
  {
    title: "Search and filter",
    text: "Choose a category, an area and the language you speak.",
  },
  {
    title: "View the profile",
    text: "See services, languages, the area on a map and registration details.",
  },
  {
    title: "Contact directly",
    text: "Message the business on WhatsApp or call them. No account needed.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand">
        About
      </p>
      <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
        A language-based local business directory
      </h1>
      <p className="mt-4 text-lg text-muted">
        Hemma i Sverige helps newcomers in Stockholm find registered local
        businesses (home bakers, caterers, beauty parlours, salons and tailors)
        that speak their language.
      </p>

      <section className="mt-10 border-t border-line pt-6">
        <h2 className="text-xl font-semibold text-ink">Why it exists</h2>
        <p className="mt-2 text-ink">
          Many small businesses run by people from newcomer communities are only
          shared in WhatsApp and Facebook groups. Newcomers are not part of
          those groups yet, and big platforms like Google Maps cannot filter by
          the language a business speaks. Hemma i Sverige brings these
          businesses together in one searchable place.
        </p>
      </section>

      <section className="mt-8 border-t border-line pt-6">
        <h2 className="text-xl font-semibold text-ink">How it works</h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-xl border border-line bg-white p-4"
            >
              <span className="text-sm font-semibold text-brand">
                Step {index + 1}
              </span>
              <h3 className="mt-1 font-semibold text-ink">{step.title}</h3>
              <p className="mt-1 text-sm text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-8 border-t border-line pt-6">
        <h2 className="text-xl font-semibold text-ink">
          How we verify businesses
        </h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-ink">
          <li>Every business has a Swedish organisation number.</li>
          <li>
            Bakers and caterers are also registered as food businesses with
            their municipality.
          </li>
          <li>The owner has agreed to be listed.</li>
          <li>New suggestions are checked before they are published.</li>
        </ul>
      </section>

      <section className="mt-8 border-t border-line pt-6">
        <h2 className="text-xl font-semibold text-ink">Privacy</h2>
        <p className="mt-2 text-ink">
          Many listings are home-based, so maps show only the area, never an
          exact address. Contact happens directly through WhatsApp or phone.
          This site does not store any messages or visitor data.
        </p>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/#results"
          className="rounded-lg bg-brand-dark px-5 py-3 font-semibold text-white hover:bg-brand"
        >
          Browse businesses
        </Link>
        <Link
          href="/suggest"
          className="rounded-lg border border-line px-5 py-3 font-semibold text-ink hover:border-brand"
        >
          Register your business
        </Link>
      </div>
    </div>
  );
}
