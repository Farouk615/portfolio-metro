import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-6 pb-10 pt-24">
      <div className="flex flex-col gap-3 border-t-[3px] border-ink pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display font-semibold">© 2026 {profile.name} · Mind the gap, then say hi.</p>
        <p className="flex gap-5 text-muted">
          <a className="hover:text-ink" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="hover:text-ink" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="hover:text-ink" href={`mailto:${profile.email}`}>Email</a>
        </p>
      </div>
    </footer>
  );
}
