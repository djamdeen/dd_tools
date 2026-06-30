"use client";

import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useMemo, useState } from "react";
import {
  DEFAULT_SOURCE_TIMEZONE,
  DEFAULT_TARGET_TIMEZONE,
  TIMEZONES,
} from "./constants";
import {
  convertTimeBetweenZones,
  getDefaultDateTimeLocal,
} from "./convert-time";

export function TimeConverterTool() {
  const [dateTime, setDateTime] = useState(getDefaultDateTimeLocal);
  const [sourceTimeZone, setSourceTimeZone] = useState(DEFAULT_SOURCE_TIMEZONE);
  const [targetTimeZone, setTargetTimeZone] = useState(DEFAULT_TARGET_TIMEZONE);

  const convertedTime = useMemo(() => {
    if (!dateTime) return "—";

    try {
      return convertTimeBetweenZones(dateTime, sourceTimeZone, targetTimeZone);
    } catch {
      return "—";
    }
  }, [dateTime, sourceTimeZone, targetTimeZone]);

  return (
    <div className="flex flex-col gap-6">
      <Input
        label="Date et heure"
        type="datetime-local"
        value={dateTime}
        onChange={(event) => setDateTime(event.target.value)}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label="Fuseau horaire source"
          value={sourceTimeZone}
          onChange={(event) => setSourceTimeZone(event.target.value)}
          options={TIMEZONES}
        />
        <Select
          label="Fuseau horaire cible"
          value={targetTimeZone}
          onChange={(event) => setTargetTimeZone(event.target.value)}
          options={TIMEZONES}
        />
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-secondary">Heure convertie</p>
        <div className="rounded-lg border border-secondary/10 bg-background px-4 py-3 text-secondary capitalize">
          {convertedTime}
        </div>
      </div>
    </div>
  );
}
