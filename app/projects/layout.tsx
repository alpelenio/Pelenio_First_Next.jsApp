export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2>Akong Projects</h2>
      {children}
    </section>
  );
}