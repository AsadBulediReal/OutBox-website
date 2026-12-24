---
title: Continue a Dropbox download after a drive disconnects
summary: Find the original destination, separate completed files from unfinished work, and retry one item before restarting a large batch.
date: 2026-12-23
topic: Recovery
cover:
  src: /images/blog/external-drive.jpg
  alt: "A portable SSD connected to a laptop displaying a grid of photos."
  credit: "Samsung Memory US"
  source: https://unsplash.com/photos/person-using-laptop-with-external-hard-drive-and-mug-k8I8XAWdXxE
---

Your external SSD disconnects halfway through a video delivery. After reconnecting it, you see a project folder with a mix of finished clips and incomplete files. Before you start another download, work out which files you can keep.

## Find the exact destination

Pause the transfer if it’s still running. In the file manager, open the external drive and locate a clip that finished before the disconnect. Trace its path back to the project folder.

For example, suppose the original location was `D:\Shoot\Day-2\Camera-A\001.mov`. The same SSD might now appear under `E:`. Confirm the drive name and contents, then check where the app plans to write. If the preview shows `Day-2\Day-2`, you’ve probably selected a folder one level too deep.

Keep the partial files in place. Avoid renaming an incomplete file to make it look finished.

## Sort the batch into three groups

- **Finished and unchanged.** Compare the relative paths with the sender’s list. Use **Verify Files** in Outbox where verification is available.
- **Interrupted.** Keep the original partial copy. Try the same source and destination first. If the remote file changed, a fresh download may be necessary.
- **Missing.** Select these files separately once the drive is stable. Check that there’s room for the remaining batch with the [transfer calculator](/guide.html#estimate).

If you’ve edited a downloaded clip, save that work separately before retrying. An intentional local edit changes the checksum too.

## Retry one file first

Start with one interrupted clip. Watch where the file appears. If a second project tree starts growing, pause and recheck the destination. If the drive disconnects again, stop the batch and check the cable, power and connection before writing more data.

Some transfers restart from the beginning. Budget enough time and space for the full clip even when a partial file exists.

## Confirm the handoff

For a key clip, ask the sender for its checksum and the method they used. Compare it with the completed copy in the [file checker](/verify.html). If it differs, confirm that both of you checked the same camera folder and revision.

If the same file fails twice, [contact support](/contact.html) with your operating system, Outbox version, approximate file size and the exact error. Remove private paths, sign-in codes and shared links.
