export function generateUuid(): string {
  return crypto.randomUUID();
}

export function generateUuids(count: number): string[] {
  const safeCount = Math.min(Math.max(count, 1), 50);
  return Array.from({ length: safeCount }, () => generateUuid());
}
