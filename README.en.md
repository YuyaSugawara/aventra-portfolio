# AVENTRA GROUP

[日本語](README.md) | **English**

Everything here was planned, designed and built by AVENTRA GROUP, and is still run by us. The pictures are real screens of the public services, filled in with example content.

This repository is a showcase. The source code of the services is not published.

[![Website](images/site.webp)](https://aventra-groups.com/)

## AVENTRA AI

![The screen as the top mode is chosen](images/aven-ultra.webp)

An AI chat for everything from drafting to research. Each mode builds its answer differently and has an icon of its own. Choosing the top mode, AVEN Ultra+, plays a short light effect across its name.

[Open AVENTRA AI](https://ai.aventra-groups.com/)

[![AVENTRA AI](images/ai.webp)](https://ai.aventra-groups.com/)

## Services

<table>
<tr>
<td width="50%" valign="top">
<a href="https://vlr.aventra-groups.com/"><img src="images/vlr.webp" alt="AVENTRA VL-R screen"></a>
<h3><a href="https://vlr.aventra-groups.com/">AVENTRA VL-R</a></h3>
<b>Managing website protection (in preparation)</b>
<p>For websites that use Cloudflare. Before blocking suspicious traffic, you can check that regular visitors would not be blocked as well. The figures on the screen are examples.</p>
</td>
<td width="50%" valign="top">
<a href="https://flow.aventra-groups.com/"><img src="images/flow.webp" alt="AVENTRA Flow screen"></a>
<h3><a href="https://flow.aventra-groups.com/">AVENTRA Flow</a></h3>
<b>Scheduling and forms</b>
<p>AI drafts the dates and questions, and one link collects the answers. Each answer is encrypted on the device of the person who replies.</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://canvas.aventra-groups.com/"><img src="images/canvas.webp" alt="AVENTRA Canvas screen"></a>
<h3><a href="https://canvas.aventra-groups.com/">AVENTRA Canvas</a></h3>
<b>Maps for thinking</b>
<p>One theme opens into a map of cards. Move them around, then turn the map into a document.</p>
</td>
<td width="50%" valign="top">
<a href="https://music.aventra-groups.com/"><img src="images/music.webp" alt="AVENTRA Music screen"></a>
<h3><a href="https://music.aventra-groups.com/">AVENTRA Music</a></h3>
<b>Music player</b>
<p>Find a track by artist and play it at once. Favorites and playlists need no account.</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://meet.aventra-groups.com/"><img src="images/meet.webp" alt="AVENTRA Meet screen"></a>
<h3><a href="https://meet.aventra-groups.com/">AVENTRA Meet</a></h3>
<b>Online meetings</b>
<p>Up to six people, one link, nothing to install.</p>
</td>
<td width="50%" valign="top">
<a href="https://live.aventra-groups.com/"><img src="images/live.webp" alt="AVENTRA LIVE screen"></a>
<h3><a href="https://live.aventra-groups.com/">AVENTRA LIVE</a></h3>
<b>A desk for streamers</b>
<p>Read YouTube, Twitch and KICK chats side by side. TikTok comments open in a small window next to it. The running order, announcements and OBS controls share the same screen.</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://studio.aventra-groups.com/"><img src="images/studio.webp" alt="AVENTRA Studio screen"></a>
<h3><a href="https://studio.aventra-groups.com/">AVENTRA Studio</a></h3>
<b>Video editing</b>
<p>Finds the silent parts of a video and cuts them. Quick editing needs no account, and the video is not uploaded.</p>
</td>
<td width="50%" valign="top">
<a href="https://status.aventra-groups.com/"><img src="images/status.webp" alt="System status screen"></a>
<h3><a href="https://status.aventra-groups.com/">System status</a></h3>
<b>Service health</b>
<p>Shows which services are available and how they have been running.</p>
</td>
</tr>
</table>

## How it is built

- Everything runs on Cloudflare. Most screens are written in plain HTML, CSS and JavaScript without a framework. VL-R is written in TypeScript.
- Automated tests operate the screens in Chrome and WebKit, the engine family behind Safari, from phone to desktop widths.
- The website scored 99 for performance and 100 for accessibility in Lighthouse on mobile (measured on December 23, 2026).
- Movement is reduced for people who ask their device for less motion.

## Sample code

Small stand-alone pieces, rewritten from ideas used in the services.

- [Japanese public holidays](samples/japanese-holidays/holidays.mjs): works out substitute holidays from the rules as well. [Tests](samples/japanese-holidays/holidays.test.mjs) run with `node --test`.
- [A dialog that opens smoothly](samples/opening-motion/index.html): it moves when closing too, with no library.
- [Running order timer](samples/rundown/rundown.mjs): gives the current item, the time left and what comes next.
- [Color contrast](samples/contrast/contrast.mjs): works out the contrast ratio of text and background.
- [A ring drawn with lines](samples/line-ring/index.html): a solid-looking ring made only of thin lines.

## Contact

For projects, please use the [inquiry form](https://support.aventra-groups.com/en/estimate).

## Rights

© 2026 AVENTRA GROUP. All rights reserved. Please do not republish or reuse the text, pictures, logos or code without permission. Other service names are trademarks of their owners.
