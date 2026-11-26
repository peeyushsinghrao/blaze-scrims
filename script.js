/**
 * VANGUARD SCRIMS — Client Logic
 * Syncs lobby tier/time/slot selection across hero ticket, schedule table,
 * scoring calculator, rules tabs, standings table, and WhatsApp/UPI dispatch.
 */
(function () {
  const cfg = window.SCRIM_CONFIG;
  if (!cfg) return;

  document.querySelectorAll("[data-config-brand]").forEach((el) => {
    el.textContent = cfg.brandName;
  });
  document.querySelectorAll("[data-config-upi]").forEach((el) => {
    el.textContent = cfg.upiId;
  });
  document.querySelectorAll("[data-config-whatsapp]").forEach((el) => {
    el.textContent = cfg.whatsappDisplay;
  });
  document.querySelectorAll("[data-config-year]").forEach((el) => {
    el.textContent = cfg.year;
  });
  document.querySelectorAll("[data-config-operator]").forEach((el) => {
    el.textContent = cfg.operatorNote;
  });
  document.querySelectorAll("[data-config-discord-link]").forEach((el) => {
    el.href = cfg.discordUrl;
    el.textContent = cfg.discordLabel;
  });
  document.querySelectorAll("[data-config-ig-link]").forEach((el) => {
    el.href = cfg.instagramUrl;
    el.textContent = cfg.instagramHandle;
  });
  document.querySelectorAll("[data-config-email]").forEach((el) => {
    el.href = `mailto:${cfg.supportEmail}`;
    el.textContent = cfg.supportEmail;
  });

  let state = {
    tierId: "pro",
    windowCode: "P19",
    selectedSlot: 9
  };

  const els = {
    tierTabs: document.querySelectorAll(".tier-tab"),
    windowSwitcher: document.getElementById("windowSwitcher"),
    ticketHeading: document.getElementById("ticketHeading"),
    ticketSub: document.getElementById("ticketSub"),
    payFirst: document.getElementById("payFirst"),
    paySecond: document.getElementById("paySecond"),
    payThird: document.getElementById("payThird"),
    payMvp: document.getElementById("payMvp"),
    slotOpenCount: document.getElementById("slotOpenCount"),
    heroSlotMatrix: document.getElementById("heroSlotMatrix"),
    ticketMaps: document.getElementById("ticketMaps"),
    ticketSelectionNote: document.getElementById("ticketSelectionNote"),
    heroBookBtn: document.getElementById("heroBookBtn"),
    formTier: document.getElementById("formTier"),
    formWindow: document.getElementById("formWindow"),
    formSlot: document.getElementById("formSlot"),
    dispatchFeeTag: document.getElementById("dispatchFeeTag")
  };

  function getActiveTier() {
    return cfg.tiers[state.tierId] || cfg.tiers.pro;
  }

  function getActiveWindow() {
    const tier = getActiveTier();
    return tier.windows.find((w) => w.code === state.windowCode) || tier.windows[0];
  }

  function renderLobbyState() {
    const tier = getActiveTier();
    const win = getActiveWindow();
    state.windowCode = win.code;

    if (!win.openSlots.includes(state.selectedSlot)) {
      state.selectedSlot = win.openSlots[0] || 9;
    }

    els.tierTabs.forEach((tab) => {
      const active = tab.dataset.tier === tier.id;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    els.windowSwitcher.innerHTML = "";
    tier.windows.forEach((w) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `window-btn${w.code === win.code ? " is-active" : ""}`;
      btn.textContent = w.time.replace(" IST", "");
      btn.addEventListener("click", () => {
        state.windowCode = w.code;
        renderLobbyState();
      });
      els.windowSwitcher.appendChild(btn);
    });

    els.ticketHeading.textContent = `${tier.name} · ${win.time}`;
    els.ticketSub.textContent = `${tier.matches}-Match Rotation · Sample Lobby #${win.code} (Demo Preview)`;
    els.payFirst.textContent = `₹${tier.payouts.first}`;
    els.paySecond.textContent = `₹${tier.payouts.second}`;
    els.payThird.textContent = `₹${tier.payouts.third}`;
    els.payMvp.textContent = `₹${tier.payouts.mvp}`;
    els.slotOpenCount.textContent = `${win.openSlots.length} Open / 12`;
    els.ticketMaps.textContent = [...new Set(tier.maps)].join(" · ").toUpperCase();
    els.heroBookBtn.textContent = `Book Slot #${String(state.selectedSlot).padStart(2, "0")} — ₹${tier.entryFee}`;
    els.dispatchFeeTag.textContent = `ENTRY: ₹${tier.entryFee}`;

    els.heroSlotMatrix.innerHTML = "";
    for (let i = 1; i <= 12; i++) {
      const numStr = String(i).padStart(2, "0");
      const isOpen = win.openSlots.includes(i);
      if (isOpen) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `slot-btn${i === state.selectedSlot ? " is-selected" : ""}`;
        btn.innerHTML = `<span>#${numStr}</span><span>${i === state.selectedSlot ? "SELECTED" : "OPEN"}</span>`;
        btn.addEventListener("click", () => {
          state.selectedSlot = i;
          renderLobbyState();
        });
        els.heroSlotMatrix.appendChild(btn);
      } else {
        const div = document.createElement("div");
        div.className = "slot-locked";
        const squadAlias = cfg.sampleRoster[i] || "LOCKED";
        div.innerHTML = `<span>#${numStr}</span><span>${squadAlias}</span>`;
        els.heroSlotMatrix.appendChild(div);
      }
    }

    els.ticketSelectionNote.textContent = `Selected: Slot #${String(state.selectedSlot).padStart(2, "0")}`;

    els.formTier.value = tier.id;
    els.formWindow.innerHTML = "";
    tier.windows.forEach((w) => {
      const opt = document.createElement("option");
      opt.value = w.code;
      opt.textContent = `${w.time} — ${w.label}`;
      if (w.code === win.code) opt.selected = true;
      els.formWindow.appendChild(opt);
    });

    els.formSlot.innerHTML = "";
    win.openSlots.forEach((slotNum) => {
      const opt = document.createElement("option");
      opt.value = String(slotNum);
      opt.textContent = `Slot #${String(slotNum).padStart(2, "0")} (Open)`;
      if (slotNum === state.selectedSlot) opt.selected = true;
      els.formSlot.appendChild(opt);
    });
  }

  els.tierTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.tierId = tab.dataset.tier;
      state.windowCode = cfg.tiers[state.tierId].windows[0].code;
      renderLobbyState();
    });
  });

  document.querySelectorAll("[data-pick-tier]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.tierId = btn.dataset.pickTier;
      state.windowCode = btn.dataset.pickWindow;
      renderLobbyState();
      document.getElementById("register").scrollIntoView({ behavior: "smooth" });
    });
  });

  els.formTier.addEventListener("change", () => {
    state.tierId = els.formTier.value;
    state.windowCode = cfg.tiers[state.tierId].windows[0].code;
    renderLobbyState();
  });
  els.formWindow.addEventListener("change", () => {
    state.windowCode = els.formWindow.value;
    renderLobbyState();
  });
  els.formSlot.addEventListener("change", () => {
    state.selectedSlot = parseInt(els.formSlot.value, 10);
    renderLobbyState();
  });

  renderLobbyState();

  const placementTable = { 1: 12, 2: 9, 3: 8, 4: 7, 5: 6, 6: 5, 7: 4, 8: 3, 9: 2, 10: 1, 11: 0, 12: 0 };
  const calcPlace = document.getElementById("calcPlace");
  const calcKills = document.getElementById("calcKills");
  const calcMatches = document.getElementById("calcMatches");

  function updateCalculator() {
    const rank = parseInt(calcPlace.value, 10);
    const kills = parseInt(calcKills.value, 10);
    const matches = parseInt(calcMatches.value, 10);
    const perMatchPlace = placementTable[rank] || 0;
    const totalPlace = perMatchPlace * matches;
    const totalScore = totalPlace + kills;

    document.getElementById("calcPlaceVal").textContent = `#${rank} (${perMatchPlace} pts/match)`;
    document.getElementById("calcKillsVal").textContent = `${kills} Kills (+${kills} pts)`;
    document.getElementById("calcMatchesVal").textContent = `${matches} ${matches === 1 ? "Match" : "Matches"}`;
    document.getElementById("calcPlaceTotal").textContent = `${totalPlace} PTS`;
    document.getElementById("calcKillTotal").textContent = `${kills} PTS`;
    document.getElementById("calcTotalScore").textContent = `${totalScore} PTS`;
  }

  [calcPlace, calcKills, calcMatches].forEach((input) => {
    input.addEventListener("input", updateCalculator);
  });
  updateCalculator();

  const ruleTabs = document.querySelectorAll(".rule-tab");
  const ruleRows = document.querySelectorAll(".protocol-row");

  function setRuleFilter(filter) {
    ruleTabs.forEach((t) => {
      const match = t.dataset.ruleFilter === filter;
      t.classList.toggle("is-active", match);
      t.setAttribute("aria-selected", String(match));
    });
    ruleRows.forEach((row) => {
      row.hidden = filter !== "all" && row.dataset.ruleCat !== filter;
    });
  }

  ruleTabs.forEach((tab) => {
    tab.addEventListener("click", () => setRuleFilter(tab.dataset.ruleFilter));
  });

  document.querySelectorAll("[data-jump-rule]").forEach((link) => {
    link.addEventListener("click", () => {
      setRuleFilter(link.dataset.jumpRule);
    });
  });

  const standingsTabs = document.querySelectorAll(".standings-tab");
  const standingsBody = document.getElementById("standingsBody");

  function renderStandings(period) {
    standingsTabs.forEach((t) => {
      const active = t.dataset.period === period;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });

    const rows = cfg.standings[period] || cfg.standings.weekly;
    standingsBody.innerHTML = rows
      .map(
        (r) => `
      <tr>
        <td class="mono-cell">#0${r.rank}</td>
        <td><strong>${r.squad}</strong></td>
        <td class="mono-cell">${r.matches}</td>
        <td class="mono-cell">${r.booyah}</td>
        <td class="mono-cell">${r.kills}</td>
        <td class="mono-cell strong-num">${r.points}</td>
        <td class="mono-cell">${r.payout}</td>
      </tr>`
      )
      .join("");
  }

  standingsTabs.forEach((tab) => {
    tab.addEventListener("click", () => renderStandings(tab.dataset.period));
  });
  renderStandings("weekly");

  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  menuToggle.addEventListener("click", () => {
    const isOpen = !mobileDrawer.hidden;
    mobileDrawer.hidden = isOpen;
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
  });

  mobileDrawer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  function attachCopyHandler(btn, textToCopy, resetLabel) {
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          btn.textContent = "Copied";
          setTimeout(() => {
            btn.textContent = resetLabel;
          }, 1800);
        });
      }
    });
  }

  attachCopyHandler(document.getElementById("copyUpiBtn"), cfg.upiId, "Copy UPI");

  const bookingForm = document.getElementById("bookingForm");
  const dispatchStatus = document.getElementById("dispatchStatus");
  const dispatchBody = document.getElementById("dispatchBody");

  function setError(inputId, errId, msg) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errId);
    input.classList.toggle("has-error", Boolean(msg));
    err.textContent = msg;
    return !msg;
  }

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const squad = document.getElementById("squadName").value.trim();
    const ign = document.getElementById("captainIgn").value.trim();
    const uid = document.getElementById("captainUid").value.trim();
    const phone = document.getElementById("whatsappInput").value.trim();
    const utr = document.getElementById("utrRef").value.trim();

    const validSquad = setError("squadName", "errSquadName", squad.length < 2 ? "Enter your squad tag or name." : "");
    const validIgn = setError("captainIgn", "errCaptainIgn", ign.length < 2 ? "Enter the IGL / captain IGN." : "");
    const validUid = setError("captainUid", "errCaptainUid", /^\d{8,12}$/.test(uid) ? "" : "Enter a valid 8–12 digit numeric Free Fire UID.");
    const phoneDigits = phone.replace(/\D/g, "");
    const validPhone = setError("whatsappInput", "errWhatsapp", phoneDigits.length < 10 ? "Enter a valid 10-digit WhatsApp number." : "");

    if (!validSquad || !validIgn || !validUid || !validPhone) {
      return;
    }

    const tier = getActiveTier();
    const win = getActiveWindow();
    const slotLabel = `#${String(state.selectedSlot).padStart(2, "0")}`;
    const bookingText = [
      `*${cfg.brandName} — SCRIM SLOT BOOKING*`,
      `Squad: ${squad}`,
      `Captain IGN: ${ign}`,
      `Captain UID: ${uid}`,
      `WhatsApp: ${phone}`,
      `Lobby: ${tier.name} (${win.time})`,
      `Slot Requested: ${slotLabel}`,
      `Entry Fee: ₹${tier.entryFee} via ${cfg.upiId}`,
      utr ? `UTR Ref: ${utr}` : "Payment Status: Sending UPI screenshot now"
    ].join("\n");

    const waUrl = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(bookingText)}`;

    dispatchStatus.textContent = "BOOKING TICKET READY";
    dispatchStatus.classList.add("is-ready");

    dispatchBody.innerHTML = `
      <h3 class="dispatch-title">Slot ${slotLabel} Ticket Prepared</h3>
      <p class="dispatch-copy">Pay ₹${tier.entryFee} to the UPI ID below, then tap WhatsApp Dispatch to send your squad slip directly to the organizer desk.</p>
      <dl class="ticket-summary-dl">
        <div><dt>Squad</dt><dd>${escapeHtml(squad)}</dd></div>
        <div><dt>Captain UID</dt><dd>${escapeHtml(uid)}</dd></div>
        <div><dt>Lobby &amp; Slot</dt><dd>${tier.name} · ${win.time} (${slotLabel})</dd></div>
        <div><dt>Entry Payable</dt><dd>₹${tier.entryFee}</dd></div>
      </dl>
      <div class="upi-box">
        <div>
          <span class="upi-box-label">PAY ENTRY VIA UPI</span>
          <strong class="upi-box-id">${escapeHtml(cfg.upiId)}</strong>
        </div>
        <button type="button" class="copy-btn" id="copyConfirmedUpiBtn">Copy UPI</button>
      </div>
      <div class="dispatch-cta-stack">
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-amber">Send Booking on WhatsApp</a>
        <button type="button" class="btn btn-steel-outline" id="copyBookingMsgBtn">Copy Slip for Discord</button>
      </div>
    `;

    attachCopyHandler(document.getElementById("copyConfirmedUpiBtn"), cfg.upiId, "Copy UPI");
    attachCopyHandler(document.getElementById("copyBookingMsgBtn"), bookingText, "Copy Slip for Discord");
  });

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
