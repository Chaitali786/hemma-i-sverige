import RegisterForm from "@/components/RegisterForm";

export const metadata = {
  title: "Register your business",
};

export default function SuggestPage() {
  return (
    <div className="mx-auto border  m-4 rounded max-w-xl px-4 py-10">
      <h1 className="text-3xl font-bold text-ink">Register your business</h1>
      <p className="mt-2 text-muted">
        We only list registered businesses. We check the organisation number before anything is published.
      </p>
      <div className="mt-8">
        <RegisterForm />
      </div>
    </div>
  );
}