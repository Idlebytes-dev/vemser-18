"use strict";

const OPEN_F1 = "https://api.openf1.org/v1/";
const SEASON = 2024;
const SAO_PAULO = {
  id: "sao-paulo",
  title: "GP de São Paulo",
  location: "Interlagos · São Paulo, Brasil",
  date: "2024-11-03",
};

// Referência para exibição quando a OpenF1 estiver indisponível.
// https://www.formula1.com/en/results/2024/races/1249/brazil/race-result
// https://www.formula1.com/en/results/2024/races/1249/brazil/fastest-laps
const SAO_PAULO_PODIUM = [
  { position: 1, number: 1, name: "Max Verstappen", code: "VER", team: "Red Bull Racing", duration: 7614.430 },
  { position: 2, number: 31, name: "Esteban Ocon", code: "OCO", team: "Alpine Renault", gap: 19.477 },
  { position: 3, number: 10, name: "Pierre Gasly", code: "GAS", team: "Alpine Renault", gap: 22.532 },
];

const SAO_PAULO_BEST_LAPS = new Map([
  [1, { number: 67, duration: 80.472, sectors: [null, null, null] }],
  [31, { number: 64, duration: 81.771, sectors: [null, null, null] }],
  [10, { number: 66, duration: 81.645, sectors: [null, null, null] }],
]);

const ui = {
  contrast: document.querySelector("#btn-contraste"),
  raceSelect: document.querySelector("#race-select"),
  raceTitle: document.querySelector("#race-title"),
  raceLocation: document.querySelector("#race-location"),
  raceDate: document.querySelector("#race-date"),
  raceStatus: document.querySelector("#race-status"),
  raceRetry: document.querySelector("#race-retry"),
  cards: document.querySelector("#podium-cards"),
  cardTemplate: document.querySelector("#podium-card-template"),
  share: document.querySelector("#share-podium"),
  lapHeading: document.querySelector("#laps-heading"),
  lapDriver: document.querySelector("#lap-driver"),
  lapStatus: document.querySelector("#lap-status"),
  lapRetry: document.querySelector("#lap-retry"),
  lapData: document.querySelector("#lap-data"),
  lapDetails: document.querySelector("#lap-details"),
  lapRows: document.querySelector("#lap-rows"),
  bestLapTime: document.querySelector("#best-lap-time"),
  bestLapNumber: document.querySelector("#best-lap-number"),
  bestSectors: [1, 2, 3].map((number) => document.querySelector(`#best-sector-${number}`)),
};

const races = new Map([[SAO_PAULO.id, SAO_PAULO]]);
const podiumCache = new Map();
const lapCache = new Map();
let calendarLoaded = false;
let raceRequest;
let lapRequest;
let nextRequestSlot = Promise.resolve();

const dateFormat = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" });
const secondsFormat = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 3,
  maximumFractionDigits: 3,
});

async function openF1(endpoint, filters, signal) {
  // A faixa gratuita permite até três requisições por segundo.
  const turn = nextRequestSlot;
  nextRequestSlot = turn.then(() => new Promise((resolve) => setTimeout(resolve, 350)));
  await turn;
  signal.throwIfAborted();

  const url = new URL(endpoint, OPEN_F1);
  url.search = new URLSearchParams(filters);
  const timeout = AbortSignal.timeout(6500);
  let response;
  try {
    response = await fetch(url, { signal: AbortSignal.any([signal, timeout]) });
  } catch (error) {
    signal.throwIfAborted();
    if (timeout.aborted) throw new Error("A OpenF1 demorou para responder.", { cause: error });
    throw new Error("Não foi possível conectar à OpenF1.", { cause: error });
  }
  if (response.status === 429) {
    throw new Error("Limite de consultas da OpenF1 atingido. Aguarde antes de tentar novamente.");
  }
  if (!response.ok) throw new Error("A OpenF1 está indisponível. Tente novamente.");
  const rows = await response.json().catch(() => null);
  if (!Array.isArray(rows)) throw new Error("Resposta inesperada da OpenF1.");
  return rows;
}

function sessionToRace(session) {
  const isSaoPaulo = session.country_code === "BRA" || session.country_name === "Brazil";
  const offset = /^(-?)(\d{2}):(\d{2}):\d{2}$/.exec(session.gmt_offset ?? "");
  const minutes = offset ? (Number(offset[2]) * 60 + Number(offset[3])) * (offset[1] ? -1 : 1) : 0;
  const localTime = new Date(Date.parse(session.date_start) + minutes * 60_000);
  const date = localTime.toISOString().slice(0, 10);
  return {
    id: isSaoPaulo ? SAO_PAULO.id : String(session.session_key),
    sessionKey: session.session_key,
    title: isSaoPaulo ? SAO_PAULO.title : `GP · ${session.location || session.country_name || session.circuit_short_name || session.session_key}`,
    location: isSaoPaulo ? SAO_PAULO.location : [session.circuit_short_name, session.country_name].filter(Boolean).join(" · "),
    date,
  };
}

async function loadCalendar(signal) {
  const sessions = await openF1("sessions", { year: SEASON, session_name: "Race" }, signal);
  const calendar = sessions
    .filter((session) => session?.session_name === "Race" && !session.is_cancelled
      && Number.isInteger(session.session_key) && Number.isFinite(Date.parse(session.date_start)))
    .map(sessionToRace)
    .sort((a, b) => a.date.localeCompare(b.date));

  if (!calendar.some((race) => race.id === SAO_PAULO.id)) {
    throw new Error("O GP de São Paulo não está disponível no calendário da OpenF1.");
  }

  const selectedId = ui.raceSelect.value;
  races.clear();
  for (const race of calendar) races.set(race.id, race);
  ui.raceSelect.replaceChildren(...Array.from(races.values(), (race) => new Option(race.title, race.id)));
  ui.raceSelect.value = races.has(selectedId) ? selectedId : SAO_PAULO.id;
  ui.raceSelect.disabled = races.size <= 1;
  calendarLoaded = true;
}

async function fetchPodium(race, signal) {
  if (podiumCache.has(race.sessionKey)) return podiumCache.get(race.sessionKey);
  const filters = { session_key: race.sessionKey };
  const [results, drivers] = await Promise.all([
    openF1("session_result", { ...filters, "position<": 3 }, signal),
    openF1("drivers", filters, signal),
  ]);

  const driversByNumber = new Map(drivers.filter(Boolean).map((driver) => [driver.driver_number, driver]));
  const podium = [1, 2, 3].map((position) => {
    const result = results.find((row) => row?.position === position && !row.dsq && !row.dns && !row.dnf);
    const driver = driversByNumber.get(result?.driver_number);
    if (!result || typeof driver?.full_name !== "string" || !driver.full_name.trim()) {
      throw new Error("O pódio retornado pela OpenF1 está incompleto.");
    }
    const name = [driver.first_name, driver.last_name];
    return {
      position,
      number: result.driver_number,
      name: name.every((part) => typeof part === "string" && part.trim())
        ? name.map((part) => part.trim()).join(" ")
        : driver.full_name.trim(),
      code: driver.name_acronym,
      team: driver.team_name,
      duration: result.duration,
      gap: result.gap_to_leader,
    };
  });
  podiumCache.set(race.sessionKey, podium);
  return podium;
}

async function fetchLaps(race, driver, signal) {
  const key = `${race.sessionKey}:${driver.number}`;
  if (lapCache.has(key)) return lapCache.get(key);
  const rows = await openF1("laps", { session_key: race.sessionKey, driver_number: driver.number }, signal);
  const laps = rows
    .filter((lap) => Number.isInteger(lap?.lap_number) && lap.lap_number > 0 && lap.driver_number === driver.number)
    .map((lap) => ({
      number: lap.lap_number,
      duration: lap.lap_duration,
      sectors: [lap.duration_sector_1, lap.duration_sector_2, lap.duration_sector_3],
      pitOut: lap.is_pit_out_lap === true,
    }))
    .sort((a, b) => a.number - b.number);

  const best = laps.reduce((fastest, lap) => {
    if (!hasTime(lap.duration) || lap.pitOut) return fastest;
    return !fastest || lap.duration < fastest.duration ? lap : fastest;
  }, null);

  if (!best) throw new Error("A OpenF1 não retornou voltas cronometradas para este piloto.");
  const timing = { best, laps };
  lapCache.set(key, timing);
  return timing;
}

function hasTime(seconds) {
  return Number.isFinite(seconds) && seconds > 0;
}

function formatTime(seconds, raceTime = false) {
  if (!hasTime(seconds)) return "—";
  const totalMs = Math.round(seconds * 1000);
  const wholeSeconds = Math.floor(totalMs / 1000);
  const minutes = Math.floor(wholeSeconds / 60);
  const hours = Math.floor(minutes / 60);
  const remainder = String(wholeSeconds % 60).padStart(2, "0");
  const milliseconds = String(totalMs % 1000).padStart(3, "0");
  if (raceTime) return `${hours}:${String(minutes % 60).padStart(2, "0")}:${remainder},${milliseconds}`;
  return `${minutes}:${remainder},${milliseconds}`;
}

function formatSector(seconds) {
  return hasTime(seconds) ? `${secondsFormat.format(seconds)} s` : "—";
}

function formatGap(gap) {
  if (hasTime(gap)) return `+${secondsFormat.format(gap)} s`;
  const lapped = typeof gap === "string" && /^\+(\d+) LAPS?$/i.exec(gap);
  if (lapped) return `+${lapped[1]} ${lapped[1] === "1" ? "volta" : "voltas"}`;
  return "—";
}

function showRaceHeading(race) {
  ui.raceTitle.textContent = race.title;
  ui.raceLocation.textContent = race.location;
  ui.raceDate.dateTime = race.date;
  ui.raceDate.textContent = dateFormat.format(new Date(race.date));
}

function showPodium(race, podium) {
  ui.cards.replaceChildren(...podium.map((driver) => {
    const card = ui.cardTemplate.content.cloneNode(true);
    card.querySelector(".card-position").textContent = `P${driver.position}`;
    card.querySelector(".card-code").textContent = driver.code || `#${driver.number}`;
    card.querySelector(".driver-name").textContent = driver.name;
    card.querySelector(".driver-team").textContent = driver.team || "Equipe indisponível";
    card.querySelector(".result-label").textContent = driver.position === 1 ? "Tempo total: " : "Diferença para o vencedor: ";
    card.querySelector(".result-value").textContent = driver.position === 1 ? formatTime(driver.duration, true) : formatGap(driver.gap);
    const button = card.querySelector(".lap-button");
    button.setAttribute("aria-label", `Ver voltas de ${driver.name}`);
    button.dataset.driver = String(driver.number);
    button.addEventListener("click", () => {
      showLaps(race, driver);
      ui.lapHeading.focus();
    });
    return card;
  }));

  const message = [`${race.title} ${SEASON} — Pódio`, ...podium.map((driver) => (
    `${driver.position}º ${driver.name} · ${driver.team || "Equipe indisponível"}`
  ))].join("\n");
  ui.share.href = `https://wa.me/?text=${encodeURIComponent(message)}`;
  ui.share.hidden = false;
}

function resetLapPanel() {
  ui.lapDriver.textContent = "Selecione um piloto no pódio.";
  ui.lapStatus.textContent = "";
  ui.lapRetry.hidden = true;
  ui.lapRetry.onclick = null;
  ui.lapDetails.open = false;
  ui.lapData.hidden = true;
  ui.lapData.setAttribute("aria-busy", "false");
  ui.lapRows.replaceChildren();
}

function showTiming(best, laps) {
  ui.bestLapTime.textContent = formatTime(best.duration);
  ui.bestLapNumber.textContent = best.number;
  ui.bestSectors.forEach((sector, index) => { sector.textContent = formatSector(best.sectors[index]); });
  ui.lapDetails.hidden = laps.length === 0;
  ui.lapRows.replaceChildren(...laps.map((lap) => {
    const row = document.createElement("tr");
    if (lap === best) row.classList.add("fastest-row");
    const values = [lap === best ? `${lap.number} · Melhor` : lap.number, formatTime(lap.duration), ...lap.sectors.map(formatSector)];
    for (const value of values) {
      const cell = row.insertCell();
      cell.textContent = value;
    }
    return row;
  }));
  ui.lapData.hidden = false;
}

async function showLaps(race, driver) {
  lapRequest?.abort();
  const { signal } = lapRequest = new AbortController();
  resetLapPanel();
  ui.lapDriver.textContent = `${driver.name} · ${driver.team || `#${driver.number}`}`;
  ui.cards.querySelectorAll(".lap-button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.driver === String(driver.number)));
  });

  const reference = race.id === SAO_PAULO.id && SAO_PAULO_BEST_LAPS.get(driver.number);
  if (!race.sessionKey && reference) {
    showTiming(reference, []);
    ui.lapStatus.textContent = "Melhor volta publicada pela Fórmula 1. Setores indisponíveis.";
    return;
  }

  ui.lapStatus.textContent = "Buscando tempos na OpenF1…";
  ui.lapData.setAttribute("aria-busy", "true");
  try {
    const { best, laps } = await fetchLaps(race, driver, signal);
    if (signal.aborted) return;
    showTiming(best, laps);
    ui.lapStatus.textContent = `${laps.length} voltas registradas pela OpenF1.`;
  } catch (error) {
    if (signal.aborted) return;
    ui.lapStatus.textContent = error.message;
    if (reference) {
      showTiming(reference, []);
      ui.lapStatus.textContent = `${error.message} Exibindo a melhor volta publicada pela Fórmula 1, sem setores.`;
    }
    ui.lapRetry.hidden = false;
    ui.lapRetry.onclick = () => {
      ui.lapHeading.focus();
      showLaps(race, driver);
    };
  } finally {
    if (!signal.aborted) ui.lapData.setAttribute("aria-busy", "false");
  }
}

async function showRace(raceId) {
  raceRequest?.abort();
  lapRequest?.abort();
  const { signal } = raceRequest = new AbortController();
  let race = races.get(raceId) ?? SAO_PAULO;
  resetLapPanel();
  showRaceHeading(race);
  ui.cards.setAttribute("aria-busy", "true");
  ui.cards.replaceChildren();
  ui.share.hidden = true;
  ui.share.removeAttribute("href");
  ui.raceRetry.hidden = true;
  ui.raceStatus.textContent = "Buscando pódio na OpenF1…";

  try {
    if (!calendarLoaded) await loadCalendar(signal);
    if (signal.aborted) return;
    race = races.get(raceId) ?? SAO_PAULO;
    const podium = await fetchPodium(race, signal);
    if (signal.aborted) return;
    showRaceHeading(race);
    showPodium(race, podium);
    ui.raceStatus.textContent = "Pódio carregado da OpenF1.";
    showLaps(race, podium[0]);
  } catch (error) {
    if (signal.aborted) return;
    ui.raceStatus.textContent = error.message;
    ui.raceRetry.hidden = false;
    if (race.id === SAO_PAULO.id) {
      showPodium(race, SAO_PAULO_PODIUM);
      ui.raceStatus.textContent = `${error.message} Exibindo o pódio publicado pela Fórmula 1.`;
      showLaps({ ...SAO_PAULO, sessionKey: race.sessionKey }, SAO_PAULO_PODIUM[0]);
    }
  } finally {
    if (!signal.aborted) ui.cards.setAttribute("aria-busy", "false");
  }
}

function setHighContrast(enabled) {
  document.body.classList.toggle("alto-contraste", enabled);
  ui.contrast.setAttribute("aria-pressed", String(enabled));
}

const contrastKey = "f1-race-explorer-contrast";
try {
  setHighContrast(localStorage.getItem(contrastKey) === "true");
} catch {
  // O controle continua funcionando se o navegador bloquear o armazenamento.
}
ui.contrast.addEventListener("click", () => {
  const enabled = ui.contrast.getAttribute("aria-pressed") !== "true";
  setHighContrast(enabled);
  try {
    localStorage.setItem(contrastKey, String(enabled));
  } catch {
    // O contraste ainda é aplicado à página atual.
  }
});

ui.raceSelect.addEventListener("change", () => showRace(ui.raceSelect.value));
ui.raceRetry.addEventListener("click", () => {
  (ui.raceSelect.disabled ? ui.raceTitle : ui.raceSelect).focus();
  showRace(ui.raceSelect.value);
});
showRace(SAO_PAULO.id);
