import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data, error } = await supabase.from("businesses").select("name, area");

  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <main>
        <ul>
          {data.map((b) => (
            <li key={b.name}>{b.name} – {b.area}</li>
          ))}
        </ul>
      </main>
    </div>
  );
}