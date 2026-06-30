export function formatElapsedTime(milliseconds: number): string {
  const totalCentiseconds = Math.floor(milliseconds / 10);
  const centiseconds = totalCentiseconds % 100;
  const totalSeconds = Math.floor(totalCentiseconds / 100);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours = Math.floor(totalSeconds / 3600);

  const centisecondsLabel = centiseconds.toString().padStart(2, "0");
  const secondsLabel = seconds.toString().padStart(2, "0");
  const minutesLabel = minutes.toString().padStart(2, "0");
  const hoursLabel = hours.toString().padStart(2, "0");

  if (hours > 0) {
    return `${hoursLabel}:${minutesLabel}:${secondsLabel}.${centisecondsLabel}`;
  }

  return `${minutesLabel}:${secondsLabel}.${centisecondsLabel}`;
}
