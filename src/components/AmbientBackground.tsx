export default function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blob-1 opacity-60 blur-3xl" />
      <div className="absolute right-[-10%] top-1/4 h-[28rem] w-[28rem] rounded-full bg-blob-2 opacity-40 blur-3xl" />
      <div className="absolute bottom-[-10%] left-1/3 h-96 w-96 rounded-full bg-blob-3 opacity-50 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,transparent,var(--background)_70%)]" />
    </div>
  );
}
