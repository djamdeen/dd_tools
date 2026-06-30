function parseWallTime(dateTimeLocal: string): {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
} {
  const [datePart, timePart = "00:00"] = dateTimeLocal.split("T");
  const [year, month, day] = datePart.split("-").map(Number);
  const [hour, minute] = timePart.split(":").map(Number);

  return { year, month, day, hour, minute };
}

function wallTimeToUtcTimestamp(
  dateTimeLocal: string,
  timeZone: string,
): number {
  const { year, month, day, hour, minute } = parseWallTime(dateTimeLocal);
  let guess = Date.UTC(year, month - 1, day, hour, minute);

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat("en-US", {
        timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      })
        .formatToParts(new Date(guess))
        .map((part) => [part.type, part.value]),
    );

    const displayed = Date.UTC(
      Number(parts.year),
      Number(parts.month) - 1,
      Number(parts.day),
      Number(parts.hour === "24" ? "0" : parts.hour),
      Number(parts.minute),
    );

    const target = Date.UTC(year, month - 1, day, hour, minute);
    guess += target - displayed;
  }

  return guess;
}

export function convertTimeBetweenZones(
  dateTimeLocal: string,
  fromTimeZone: string,
  toTimeZone: string,
): string {
  const utcTimestamp = wallTimeToUtcTimestamp(dateTimeLocal, fromTimeZone);

  return new Intl.DateTimeFormat("fr-FR", {
    timeZone: toTimeZone,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(utcTimestamp));
}

export function getDefaultDateTimeLocal(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hour = String(now.getHours()).padStart(2, "0");
  const minute = String(now.getMinutes()).padStart(2, "0");

  return `${year}-${month}-${day}T${hour}:${minute}`;
}
