---
title: A fake dinner deposit, a finance data breach and a WebSocket fix
seoTitle: "This Week in Cyber: Restaurant phishing, Xchanging and ws"
description: "The 2 January 2027 roundup covers fake restaurant deposits in Belgium, the Xchanging Italy data breach and security fixes for the Node.js ws library."
pubDate: 2027-01-02
series: weekly
cover: /images/restaurant-deposit.webp
coverAlt: A phone lights up beside a candle and reservation card on a restaurant table.
sources:
  - title: "Lokale Politie Grens — Safeonweb warning about fake restaurant deposits"
    url: https://www.politie.be/5350/nl/nieuws/safeonweb-phishingmails-vragen-voorschot-voor-reservatie-restaurant
  - title: "Saxo Italia — Notice about the Xchanging Italy data breach"
    url: https://campaigns.home.saxo/it-it/legal/privacy-policy/notices
  - title: "Reuters — Cyberattack on IT provider affects dozens of Italian financial firms"
    url: https://www.reuters.com/world/cyberattack-it-provider-affects-dozens-italian-financial-firms-sources-say-2026-12-30/
  - title: "websockets/ws — Security advisories"
    url: https://github.com/websockets/ws/security/advisories?state=published
  - title: "websockets/ws — Release 8.23.4"
    url: https://github.com/websockets/ws/releases/tag/8.23.4
---

*The week of 28 December 2026 to 1 January 2027.*

A reservation reminder can know your name and still send you to the wrong checkout. That was the warning Belgian police shared this week. We’re also looking at a data breach disclosed to Italian financial customers and an update for a small library used in many JavaScript projects.

## Belgium warns about fake restaurant deposits

On 30 December, Belgium’s Grens police zone shared a Safeonweb warning about emails that appear to confirm a restaurant booking. The email leads to a page asking you to pay a deposit. Some of the messages even contain genuine reservation details, such as a name or the size of the party.

If you’re expecting to pay a deposit, look up the restaurant’s number yourself and call to confirm the amount and payment method. If you already entered card details or sent money through a suspicious page, contact your bank promptly.

It’s the same judgment call David faces in [The phone call that opened the door](/blog/the-phone-call-that-opened-the-door/): someone seems to know your situation, so you need a way to verify their request independently.

## Italian financial firms notify customers after a supplier breach

Reuters reported on 30 December that the scope of the Xchanging Italy breach extended across dozens of financial firms using the same IT supplier. The incident itself happened months earlier. Saxo SIM named Xchanging in its own notice to some customers and former customers and said the incident did not directly affect their accounts or login credentials.

Personal details can still make a follow-up message about the incident seem convincing. If you receive a notice, open your provider’s official site or app directly to verify it. Use the provider’s own contact details if you need to ask whether you were affected.

## A WebSocket update worth checking if you run Node.js

WebSockets keep a connection open, which is useful for things like live dashboards and chat. The maintainers of the Node.js `ws` library published fixes for issues that could make an affected service slow down or stop responding. Version **8.23.4** includes the fixes relevant to users of the 8.x line.

If you maintain a Node.js service, run `npm ls ws` to see which version is installed and what brings it in. Update the package or the dependency that uses it, then rerun the build and audit against the updated lockfile.
