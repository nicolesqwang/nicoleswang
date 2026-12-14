import LocalTime from "./LocalTime";

export default function Footer() {
  return (
    <footer className="pb-10">
      <div className="container-site">
        <hr className="divider-dashed" />
        <div className="flex flex-col gap-3 pt-6 font-mono text-step--2 text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; {new Date().getFullYear()} Nicole Wang</span>
          <span>Set in Instrument Serif and IBM Plex</span>
          <LocalTime />
        </div>
      </div>
    </footer>
  );
}
