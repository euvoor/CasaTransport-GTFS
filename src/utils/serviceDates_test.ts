// Run with TZ=Africa/Casablanca to cover local midnight ahead of UTC.
import {
    dateFromGtfsDate, dateToCasaTramwayDate, dateToGtfsDate, getAllSundays, toGtfsDate
} from "./serviceDates.ts";

Deno.test("service dates preserve the local calendar day", () => {
    const day = toGtfsDate("2026-12-06");
    const midnight = dateFromGtfsDate(day);
    const evening = new Date(2026, 11, 6, 23, 59);
    for (const date of [midnight, evening]) {
        if (dateToCasaTramwayDate(date) !== "2026-12-06" || dateToGtfsDate(date) !== day) {
            throw new Error("Expected December 6 at both ends of the local day");
        }
    }
});

Deno.test("the 2026 Sunday calendar includes all 52 Sundays in order", () => {
    const sundays = getAllSundays(2026);
    if (sundays.length !== 52) throw new Error("Expected 52 Sundays in 2026");
    for (const [index, actual] of sundays.entries()) {
        const sunday = new Date(Date.UTC(2026, 0, 4 + 7 * index));
        const expected = sunday.toISOString().slice(0, 10).replaceAll("-", "");
        if (actual !== expected) throw new Error("Expected " + expected + ", got " + actual);
    }
});
