import { ExternalLink } from 'lucide-react';
import type { ReleaseInfo } from '../context/ReleaseContext';

export function InstallerDetails({ os, release }: { os: 'win' | 'mac'; release: ReleaseInfo }) {
  const windows = os === 'win';
  const fileName = windows ? release.winFileName : release.macFileName;
  const digest = windows ? release.winSha256 : release.macSha256;
  const hasDigest = typeof digest === 'string' && /^[a-f0-9]{64}$/i.test(digest);
  // Only interpolate plain filenames into commands that visitors may paste into a shell.
  const path = /^[\w. ()-]+$/.test(fileName) ? fileName : 'filename';
  const command = windows
    ? `Get-FileHash -Algorithm SHA256 -LiteralPath "./${path}"`
    : `shasum -a 256 "./${path}"`;

  return (
    <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap justify-between gap-x-2 text-xs">
          <span className="font-semibold">SHA-256 checksum</span>
          <span>{windows ? 'Windows' : 'macOS'} v{release.version} (Beta)</span>
        </div>
        {hasDigest ? (
          <code className="mt-1.5 block select-all break-all font-mono text-xs leading-5 text-slate-900 dark:text-slate-100">{digest}</code>
        ) : (
          <p className="mt-1 text-xs">Checksum unavailable for this file.</p>
        )}
      </div>
      {hasDigest && (
        <p>Copy the checksum above and <a href="/verify.html" target="_blank" rel="noopener noreferrer"
          className="font-semibold text-blue-700 dark:text-blue-300 underline">check the installer in your browser</a> (opens in a new tab).</p>
      )}
      <details key={os}>
        <summary className="cursor-pointer font-semibold text-blue-700 dark:text-blue-300">
          {windows ? 'How to install on Windows' : 'How to verify the macOS installer'}
        </summary>
        <div className="mt-3 space-y-3">
          {windows && (
            <a href="/blog/install-outbox-on-windows.html" className="block font-semibold text-blue-700 underline dark:text-blue-300">
              Windows installation guide with pictures and SmartScreen help
            </a>
          )}
          <p className="break-words"><code className="break-all">{fileName}</code> · Published <time dateTime={release.releaseDate}>{release.releaseDate}</time></p>
          {hasDigest && (
            <>
              <p>Before opening the file, open {windows ? 'PowerShell' : 'Terminal'} in your download folder.
                Run this command using the name of the file you saved.</p>
              <code className="block select-all break-all text-xs text-blue-700 dark:text-blue-300">{command}</code>
              <p>Compare all 64 characters with the checksum above, ignoring letter case.
                If they differ, do not open the file. A match confirms the file contents but cannot identify the publisher.</p>
            </>
          )}
          {windows && (
            <p>Outbox is in beta. Windows SmartScreen may not recognize a new release.
              Select <strong>More info</strong> to check the installer name. “Unknown publisher” means Windows
              couldn’t verify the publisher. If Windows reports malware, cancel setup.</p>
          )}
          {release.releaseUrl && (
            <a href={release.releaseUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline">
              Release notes for v{release.version}
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </details>
    </div>
  );
}
