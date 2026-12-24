const methods = [
  {
    name: 'Dropbox web',
    href: 'https://help.dropbox.com/sync/download-entire-folders',
    task: 'Save a few items once. Select multiple files or folders using the checkboxes on dropbox.com.',
    tradeoff: 'Folders arrive as ZIP files. Allow space for both the archive and its extracted contents.',
  },
  {
    name: 'Outbox Downloader (beta)',
    href: '/guide.html',
    task: 'Pick files across several subfolders in a shared link and see their combined size before downloading.',
    tradeoff: 'Requires the desktop app and Dropbox sign-in. Files download individually. Some interrupted transfers may restart.',
  },
  {
    name: 'Dropbox selective sync',
    href: 'https://help.dropbox.com/sync/selective-sync-overview',
    task: 'Keep working folders in your Dropbox account up to date on this computer.',
    tradeoff: 'Select whole folders. Changes to synced files can reach other devices, so keep a separate copy for an archive.',
  },
  {
    name: 'rclone copy',
    href: 'https://rclone.org/commands/rclone_copy/',
    task: 'Repeat a copy from a configured Dropbox account using the command line.',
    tradeoff: 'Set up a remote first. The copy command skips identical files and leaves extra files at the destination.',
  },
];

export function ComparisonTable() {
  return (
    <section id="comparison" className="py-16 md:py-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Which Dropbox download method fits your project?
        </h2>
        <p className="mt-4 mb-8 mx-auto max-w-2xl text-center text-slate-600 dark:text-slate-300">
          If you only need a few files, start in your browser. For a project that changes every day,
          decide whether you want a snapshot or a folder that stays in sync.
        </p>
        <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <table aria-label="Download options" className="w-full text-left text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <thead className="max-md:sr-only bg-slate-100 dark:bg-slate-800">
              <tr>
                <th scope="col" className="p-5 w-1/4">Method and guide</th>
                <th scope="col" className="p-5">When to use it</th>
                <th scope="col" className="p-5">What to plan for</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {methods.map(method => (
                <tr key={method.name} className="align-top max-md:grid max-md:gap-2 max-md:p-5">
                  <th scope="row" className="md:p-5">
                    <a className="text-blue-700 dark:text-blue-300 underline underline-offset-4" href={method.href}>{method.name}</a>
                  </th>
                  <td className="md:p-5">{method.task}</td>
                  <td className="md:p-5">{method.tradeoff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <strong>Before downloading a folder on dropbox.com</strong>, check both totals.
          Dropbox lists a size under 250 GB before compression and fewer than 10,000 files, including nested files.
          For example, a 12 GB folder of 12,000 photos exceeds the file count. Try downloading its subfolders separately.
          The owner’s download permissions still apply.
        </p>
      </div>
    </section>
  );
}
