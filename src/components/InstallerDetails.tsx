import { ExternalLink } from 'lucide-react';
import { useReleaseInfo } from '../context/ReleaseContext';
import installer from '../data/releaseInfo.json';

export function InstallerDetails({ os }: { os: 'win' | 'mac' }) {
  const release = useReleaseInfo();
  const windows = os === 'win';
  const fileName = windows ? release.winFileName : release.macFileName;

  // A newer GitHub release has its own files. Never display an older digest for it.
  if (release.version !== installer.version || fileName !== (windows ? installer.winFileName : installer.macFileName)) {
    return release.releaseUrl ? (
      <a href={release.releaseUrl} target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 hover:underline">
        Release notes for v{release.version}
        <ExternalLink className="w-3 h-3" />
      </a>
    ) : null;
  }

  const command = windows
    ? `Get-FileHash -Algorithm SHA256 -LiteralPath "./${fileName}"`
    : `shasum -a 256 "./${fileName}"`;

  return (
    <details className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 text-sm leading-relaxed">
      <summary className="cursor-pointer font-bold">
        {windows ? 'Windows' : 'macOS'} v{release.version} · Release details &amp; SHA-256
      </summary>
      <p className="mt-3 break-all"><code>{fileName}</code></p>
      <p>Published <time dateTime={release.releaseDate}>{release.releaseDate}</time></p>
      <p className="mt-3">
        Open {windows ? 'PowerShell' : 'Terminal'} in the folder where you saved the installer.
        If you renamed it, update the filename in this command.
      </p>
      <code className="block my-3 break-all text-blue-700 dark:text-blue-300">{command}</code>
      <p>Compare all 64 characters with the published SHA-256 below. Letter case does not matter.</p>
      <code className="block my-3 break-all">{windows ? installer.winSha256 : installer.macSha256}</code>
      <p>A match checks the file against this release. It does not verify the publisher’s identity.
        If the values differ, leave the file unopened, check the version and download it again.</p>
    </details>
  );
}
