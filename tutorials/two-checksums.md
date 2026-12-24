---
title: Why two checksums can disagree on the same file
summary: Create a three-byte sample, calculate both SHA-256 and the Dropbox content hash, and learn how to recognize a method mismatch.
date: 2026-12-23
topic: Verification
cover:
  src: /images/blog/terminal.jpg
  alt: "A terminal window displaying lines of text on a laptop screen."
  credit: "park ingyeom"
  source: https://unsplash.com/photos/laptop-screen-displaying-code-and-icons-on-dock-wm0Zdvf1eeM
---

A sender gives you a 64-character checksum for a download. You check the file, get a different 64-character value, and wonder whether to start the transfer again. First, check which method each of you used.

This experiment uses the three lowercase letters `abc`. You can repeat it without sharing any personal files.

## Create an exact three-byte sample

Open a terminal in a new, empty folder. Use the command for your operating system. Both commands create a file called `sample.txt` with no trailing newline.

**Windows PowerShell**

```powershell
[System.IO.File]::WriteAllBytes((Join-Path (Get-Location) 'sample.txt'), [byte[]](97,98,99))
```

**macOS Terminal**

```sh
printf 'abc' > sample.txt
```

If you create the file in a text editor instead, a newline or an encoding marker may add extra bytes. Check the file size before continuing.

## Run both checks

1. Open the [Outbox file checker](/verify.html). Choose **SHA-256**, select `sample.txt` and click **Check file**.
2. Paste the following reference into the expected checksum field. You should see a match.

`ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad`

3. Keep the same reference and file. Change the method to **Dropbox content hash** and click **Check file** again. The result should now say **Mismatch**.
4. Replace the reference with this value. The comparison should switch back to **Match**.

`4f8b42c22dd3729b519ba6f68d2da7cc5b2d606d05daed5ad5128cc03e6c6358`

## What changed?

The file stayed the same. The first check hashed the three bytes directly. [Dropbox’s content hash algorithm](https://docs.dropboxapi.com/dropbox-api/docs/technical-reference/content-hash) splits a file into 4 MiB blocks and hashes each block. It then joins the binary results and hashes them again. Our tiny sample occupies one block, so the second calculation still has that extra step.

For an Outbox installer, use the SHA-256 value alongside the exact [installer version](/#quickstart). For a Dropbox API value labeled `content_hash`, use the Dropbox method. If the methods and file revisions agree but the results still differ, ask the sender to check the original again before you use the copy.
