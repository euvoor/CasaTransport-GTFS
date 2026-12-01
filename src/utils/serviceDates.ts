import { eachWeekendOfYear, format } from "date-fns";
import type { GtfsDate } from "@local-types/types.ts";

export const dateToCasaTramwayDate = (date: Date): string => {
    return format(date, "yyyy-MM-dd");
}

export const toGtfsDate = (isoDate: string): GtfsDate => {
    return isoDate.replaceAll('-', '') as GtfsDate;
}

export const dateToGtfsDate = (date: Date): GtfsDate => {
    return toGtfsDate(dateToCasaTramwayDate(date)) as GtfsDate;
}

export const fromGtfsDate = (gtfsDate: GtfsDate): string => {
    return gtfsDate.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3");
}

export const dateFromGtfsDate = (gtfsDate: GtfsDate): Date => {
    return new Date(
        `${gtfsDate.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3")}T00:00:00`
    );
}

export const getAllSundays = (year: number): GtfsDate[] => {
    return eachWeekendOfYear(new Date(year, 0, 1))
        .filter(date => date.getDay() === 0)
        .map(dateToGtfsDate);
}
