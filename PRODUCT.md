# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Plain static HTML, CSS & JS (zero build step, deployed via GitHub Pages from a public GitHub repository; easy for client handoff and editing).

## Users

- **Primary:** Indian competitive Free Fire / Free Fire Max squad captains (IGLs) and 4-player mobile rosters (ages ~16–25) playing daily evening and late-night custom room scrims on Android/iOS, coordinating via Discord/WhatsApp and paying via UPI.
- **Secondary:** The client/esports organizer reviewing this site as a deliverable to replace or outperform `eagleesport.in` (`eagleesport.com`).

## Product Purpose

A white-label landing website (`VANGUARD SCRIMS`) for organizing and booking daily Free Fire paid scrims. It gives visiting squad captains immediate clarity on lobby timings, slot entry fees, transparent prize splits, official competitive scoring, anti-cheat rules, and direct slot reservation via UPI and WhatsApp/Discord—without hiding pricing or availability behind a login wall.

## Positioning

A crisp, player-trusted scrims hub that outperforms `eagleesport.in` by putting live-style lobby discovery, exact rupee payout breakdowns, and instant squad registration upfront on a fast, readable, zero-friction page—built with an editable single-file client configuration (`site-config.js`) for immediate handoff.

## Operating Context

- **Match Format:** 4-player Squad Battle Royale custom rooms (12 squads / 48 players per lobby) across Bermuda, Purgatory, Kalahari, and Nexterra map rotations.
- **Room Flow:** Squads choose a tier and time slot, submit squad & captain UID details, complete UPI verification (GPay, PhonePe, Paytm), and receive the custom Room ID & Password 10 minutes before match lock on Discord/WhatsApp.
- **Scoring:** Official competitive matrix (Booyah #1 = 12 pts, #2 = 9, #3 = 8, #4 = 7, #5 = 6, #6 = 5, #7 = 4, #8 = 3, #9 = 2, #10 = 1, #11–#12 = 0, plus 1 pt per elimination).
- **Integrity & Compliance:** Mobile-only (emulators strictly banned), zero tolerance for scripts/modded APKs/teaming, skill-based esports competition (no wagering or gambling).

## Capabilities and Constraints

- Pure static HTML, CSS, and vanilla JavaScript (no framework runtime or build server required).
- Centralized editable client configuration (`site-config.js`) for brand name, tagline, UPI ID, WhatsApp number, Discord invite, Instagram/YouTube links, and lobby fee/prize schedules.
- Interactive lobby slot explorer and live payout/fee calculator plus working client-side registration summary (prepares a formatted WhatsApp booking message and copies UPI/booking details—no backend server required).
- Honest demonstration data: sample lobby schedule and monthly points-table standings are clearly labeled as preview/demo data for client evaluation. No invented testimonials, fake player counts, or fake countdown scarcity.

## Brand Commitments

- White-label default name: **VANGUARD SCRIMS** (designed so the client can swap in their own org name in one line of `site-config.js`).
- Tone: Direct, authoritative competitive Indian esports voice—practical, transparent, fair-play focused, free of generic marketing clichés.

## Evidence on Hand

- Benchmarked directly against `eagleesport.in` / `eagleesport.com` (`user-paid`, `user-rankings`, `about-us`, `terms`): Squad-only daily lobbies (₹25–₹30 / ₹50 / ₹100 tiers), 12-team points matrix, 3-map rotation, UPI entry/payouts, 10-minute pre-match Room ID release, mobile-only anti-cheat policy, and skill-based tournament terms.
- **Absences (do not fabricate):** No verified live player counts, no verified real customer testimonials, no live database/payment gateway API, and no real client phone/UPI/Discord yet (editable demo config provided).

## Product Principles

1. **Transparency before login:** Show open lobby fees, prize splits, and scoring rules immediately instead of gating them behind `Login` or `Loading feed...`.
2. **Real scrim craft:** Use accurate Free Fire competitive mechanics (12-squad point table, map rotation, IGL/UID registration, anti-emulator rule, Room ID window).
3. **One-minute handoff:** Keep client-editable branding, contacts, and lobby schedules cleanly isolated so the client can launch without hunting through HTML.
4. **Honesty over hype:** Zero fake testimonials, zero fake "1 slot left" timers, and clear `DEMO` labeling on sample standings.
