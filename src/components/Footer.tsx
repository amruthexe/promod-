import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-hairline py-8">
      <div className="page flex flex-col gap-4 text-caption text-ink-3 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <ul className="flex gap-6">
          <li>
            <a href={profile.resumeUrl} target="_blank" rel="noopener" className="py-2 transition-colors hover:text-ink">
              Résumé
            </a>
          </li>
          <li>
            <a href={profile.instagram} target="_blank" rel="noopener noreferrer" className="py-2 transition-colors hover:text-ink">
              Instagram
            </a>
          </li>
          <li>
            <a href="#top" className="py-2 transition-colors hover:text-ink">
              Back to top
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
