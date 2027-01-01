---
title: How to install Outbox Downloader on Windows
summary: Install the Outbox Downloader beta on Windows 10 or 11 with pictures for every step, including what to do if Windows SmartScreen appears.
date: 2026-12-31
topic: Installation
cover:
  src: /images/blog/windows/laptop.jpg
  alt: A laptop showing the Windows 11 desktop on a desk by a window.
  credit: Windows
  source: https://unsplash.com/photos/a-laptop-on-a-desk-FV6Pma5U_98
---

Follow these five steps to install Outbox Downloader on a 64-bit Windows 10 or 11 PC. The examples show v1.3.5 Beta. Select any image to enlarge it.

## 1. Download Outbox for Windows

On the [official Outbox download page](/#quickstart), select **Windows (.exe)** and click **Direct Download (.exe)**. Wait for the download to finish.

[![Outbox Downloader for Windows with the blue Direct Download (.exe) button.](/images/blog/windows/windows.png)](/images/blog/windows/windows.png)

~~~details Verify checksum (optional)

### Copy the SHA-256 checksum

On the download page, copy all 64 characters under **SHA-256 checksum** for your Windows version. The value changes with each release.

[![The Windows v1.3.5 checksum and the link to check the installer in your browser.](/images/blog/windows/checksum.png)](/images/blog/windows/checksum.png)

### Compare your download

Open the [Outbox file checker](/verify.html). Choose **SHA-256**, select the downloaded `.exe`, paste the value into **Expected checksum** and click **Check file**.

[![The file checker with the Windows installer selected, a checksum entered and a Match result below Check file.](/images/blog/windows/match.png)](/images/blog/windows/match.png)

**Match** means the file agrees with the checksum you entered. If you see **Calculated only**, paste the checksum to compare. For a **Mismatch**, check the version and download a fresh copy before installing. If it still differs, [contact support](/contact.html).
~~~

## 2. Open the installer

Press **Windows + E** to open File Explorer. Go to **Downloads** or the folder you chose and double-click the Outbox setup file. The version number in your filename may differ.

[![File Explorer with the Outbox Windows setup file selected in Downloads.](/images/blog/windows/downloads.png)](/images/blog/windows/downloads.png)

If the setup wizard opens, go straight to step 4.

## 3. If Windows SmartScreen appears

Outbox Downloader is in beta, and [SmartScreen](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation) may not recognize a new release yet. If you see **“Windows protected your PC”**, select **More info** to see the app name.

[![SmartScreen warning about an unrecognized app, with More info under the message and Don’t run at the bottom.](/images/blog/windows/smartscreen.png)](/images/blog/windows/smartscreen.png)

The v1.3.5 installer is unsigned, so Windows may show **Unknown publisher**. Check that **App** matches the installer you downloaded from **outboxdownloader.com**. **Run anyway** opens setup. Choose **Don’t run** if the name differs or Windows reports malware.

[![Expanded SmartScreen warning showing the Outbox setup filename, Unknown publisher, Run anyway and Don’t run.](/images/blog/windows/smartscreen-details.png)](/images/blog/windows/smartscreen-details.png)

## 4. Complete setup

In Outbox Setup, review the folder and shortcut options. Click **Next** until you reach **Ready to Install**, then select **Install**. When setup completes, click **Finish**.

[![Example Outbox setup wizard on Ready to Install, with Back, Install and Cancel buttons.](/images/blog/windows/setup.png)](/images/blog/windows/setup.png)

## 5. Open Outbox Downloader

If Outbox doesn’t open automatically, press the **Windows** key, type **Outbox Downloader** and select the app.

[![Windows Search showing the installed Outbox Downloader app as the best match.](/images/blog/windows/launch.png)](/images/blog/windows/launch.png)

Select **Log In to Dropbox** and [sign up or log in through your browser](/blog/sign-up-or-log-in.html). Return to Outbox and follow the [transfer guide](/guide.html).
