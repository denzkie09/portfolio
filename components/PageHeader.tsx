export default function PageHeader({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <header className="max-w-3xl">
      <h1 className="text-5xl sm:text-7xl">{title}</h1>
      {intro && (
        <p className="mt-5 font-serif text-xl leading-relaxed text-text/80">
          {intro}
        </p>
      )}
    </header>
  );
}