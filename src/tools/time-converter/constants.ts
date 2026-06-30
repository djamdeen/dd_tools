export const TOOL_ID = "time-converter";

export type TimezoneOption = {
  value: string;
  label: string;
};

export const TIMEZONES: TimezoneOption[] = [
  { value: "Europe/Paris", label: "Paris (UTC+1 / UTC+2)" },
  { value: "Europe/London", label: "Londres (UTC+0 / UTC+1)" },
  { value: "Europe/Berlin", label: "Berlin (UTC+1 / UTC+2)" },
  { value: "Europe/Moscow", label: "Moscou (UTC+3)" },
  { value: "America/New_York", label: "New York (UTC-5 / UTC-4)" },
  { value: "America/Chicago", label: "Chicago (UTC-6 / UTC-5)" },
  { value: "America/Denver", label: "Denver (UTC-7 / UTC-6)" },
  { value: "America/Los_Angeles", label: "Los Angeles (UTC-8 / UTC-7)" },
  { value: "America/Sao_Paulo", label: "São Paulo (UTC-3)" },
  { value: "Asia/Tokyo", label: "Tokyo (UTC+9)" },
  { value: "Asia/Shanghai", label: "Shanghai (UTC+8)" },
  { value: "Asia/Dubai", label: "Dubaï (UTC+4)" },
  { value: "Asia/Kolkata", label: "Inde (UTC+5:30)" },
  { value: "Australia/Sydney", label: "Sydney (UTC+10 / UTC+11)" },
  { value: "Pacific/Auckland", label: "Auckland (UTC+12 / UTC+13)" },
  { value: "UTC", label: "UTC" },
];

export const DEFAULT_SOURCE_TIMEZONE = "Europe/Paris";
export const DEFAULT_TARGET_TIMEZONE = "America/New_York";
