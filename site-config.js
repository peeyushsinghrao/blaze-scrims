/**
 * VANGUARD SCRIMS — Editable Client Configuration
 * ---------------------------------------------------------------------------
 * Update the fields below to customize brand identity, payment UPI, contact
 * channels, lobby fee tiers, and sample standings for your client launch.
 */
window.SCRIM_CONFIG = {
  brandName: "VANGUARD SCRIMS",
  brandShort: "VANGUARD",
  tagline: "Skill-Based Free Fire Max Custom Room Organization",
  year: "2026",
  operatorNote: "Editable White-Label Scrims Showcase",

  // Replace these placeholders with your client's live details before launch
  upiId: "vanguardscrims@upi",
  whatsappNumber: "919876543210", // Country code + 10 digits, no '+' or spaces
  whatsappDisplay: "+91 98765 43210",
  discordUrl: "https://discord.gg/your-server-invite",
  discordLabel: "discord.gg/vanguardscrims",
  instagramHandle: "@vanguardscrims.in",
  instagramUrl: "https://instagram.com/",
  youtubeUrl: "https://youtube.com/",
  supportEmail: "organizers@vanguardscrims.example",

  // Paid Scrim Tiers (benchmarked against Indian daily FF Max scrim formats)
  tiers: {
    starter: {
      id: "starter",
      name: "STARTER",
      badge: "Daily Practice",
      entryFee: 30,
      prizePool: 300,
      matches: 3,
      maps: ["Bermuda", "Purgatory", "Kalahari"],
      payouts: {
        first: 120,
        second: 90,
        third: 60,
        mvp: 30
      },
      windows: [
        { code: "S11", time: "11:00 AM IST", label: "Morning Rush", openSlots: [4, 9, 10, 11, 12] },
        { code: "S15", time: "03:00 PM IST", label: "Afternoon Drop", openSlots: [3, 7, 10, 11, 12] }
      ]
    },
    pro: {
      id: "pro",
      name: "PRIME PRO",
      badge: "Peak Evening",
      entryFee: 50,
      prizePool: 600,
      matches: 4,
      maps: ["Bermuda", "Purgatory", "Kalahari", "Nexterra"],
      payouts: {
        first: 250,
        second: 180,
        third: 100,
        mvp: 70
      },
      windows: [
        { code: "P19", time: "07:00 PM IST", label: "Prime Time", openSlots: [9, 10, 11, 12] },
        { code: "P21", time: "09:00 PM IST", label: "Night Grind", openSlots: [6, 8, 11, 12] }
      ]
    },
    elite: {
      id: "elite",
      name: "ELITE CUP",
      badge: "6-Match Series",
      entryFee: 100,
      prizePool: 1200,
      matches: 6,
      maps: ["Bermuda", "Purgatory", "Kalahari", "Nexterra", "Bermuda", "Purgatory"],
      payouts: {
        first: 500,
        second: 350,
        third: 200,
        mvp: 150
      },
      windows: [
        { code: "E23", time: "11:00 PM IST", label: "Midnight Clash", openSlots: [5, 8, 10, 12] },
        { code: "EW20", time: "Sat–Sun 08:00 PM", label: "Weekend Cup", openSlots: [2, 6, 9, 10, 11, 12] }
      ]
    }
  },

  // Sample demo squads occupying locked slots in the ticket preview
  sampleRoster: {
    1: "GARUDA X",
    2: "KSHATRIYA 4",
    3: "NATION 7",
    4: "REDLINE FF",
    5: "DECCAN OPS",
    6: "VALKYRIE IN",
    7: "BLACKOUT",
    8: "INDUS FORCE",
    9: "MUMBAI RUSH",
    10: "SOLAR FIVE",
    11: "APEX SOUTH",
    12: "TIGER CLAW"
  },

  // Sample demo standings (clearly marked as preview data in UI)
  standings: {
    weekly: [
      { rank: 1, squad: "GARUDA ESPORTS", matches: 12, booyah: 4, kills: 94, points: 178, payout: "₹850" },
      { rank: 2, squad: "DECCAN OPS", matches: 12, booyah: 3, kills: 86, points: 162, payout: "₹610" },
      { rank: 3, squad: "REDLINE FF", matches: 11, booyah: 2, kills: 79, points: 145, payout: "₹430" },
      { rank: 4, squad: "KSHATRIYA 4", matches: 10, booyah: 2, kills: 71, points: 132, payout: "₹250" },
      { rank: 5, squad: "INDUS FORCE", matches: 9, booyah: 1, kills: 64, points: 116, payout: "₹180" }
    ],
    monthly: [
      { rank: 1, squad: "GARUDA ESPORTS", matches: 42, booyah: 14, kills: 318, points: 614, payout: "₹3,150" },
      { rank: 2, squad: "REDLINE FF", matches: 40, booyah: 11, kills: 292, points: 558, payout: "₹2,420" },
      { rank: 3, squad: "DECCAN OPS", matches: 38, booyah: 9, kills: 274, points: 512, payout: "₹1,840" },
      { rank: 4, squad: "BLACKOUT IN", matches: 35, booyah: 8, kills: 249, points: 468, payout: "₹1,190" },
      { rank: 5, squad: "NATION 7", matches: 32, booyah: 7, kills: 221, points: 420, payout: "₹780" }
    ],
    alltime: [
      { rank: 1, squad: "GARUDA ESPORTS", matches: 138, booyah: 44, kills: 1042, points: 1986, payout: "₹11,400" },
      { rank: 2, squad: "DECCAN OPS", matches: 129, booyah: 36, kills: 954, points: 1790, payout: "₹8,750" },
      { rank: 3, squad: "REDLINE FF", matches: 124, booyah: 31, kills: 910, points: 1684, payout: "₹7,120" },
      { rank: 4, squad: "KSHATRIYA 4", matches: 112, booyah: 27, kills: 808, points: 1492, payout: "₹4,980" },
      { rank: 5, squad: "INDUS FORCE", matches: 106, booyah: 23, kills: 745, points: 1378, payout: "₹3,640" }
    ]
  }
};
