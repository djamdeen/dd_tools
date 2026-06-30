export const registeredToolIds = [
  "currency-converter",
  "image-compressor",
  "image-resizer",
  "measurement-converter",
  "password-generator",
  "pdf-merger",
  "uuid-generator",
  "qr-code-generator",
  "stopwatch",
  "time-converter",
] as const;

export type RegisteredToolId = (typeof registeredToolIds)[number];

export function isRegisteredTool(toolId: string): toolId is RegisteredToolId {
  return (registeredToolIds as readonly string[]).includes(toolId);
}
