export type OpeningHours = {
  openFrom: string;
  openTo: string;
  secondOpenFrom: string;
  secondOpenTo: string;
};

function isBetween(time: string, start: string, end: string): boolean {
  return time >= start && time <= end;
}

export function isOpenNow(hours: OpeningHours, currentTime: string): boolean {
  return (
    isBetween(currentTime, hours.openFrom, hours.openTo) ||
    isBetween(currentTime, hours.secondOpenFrom, hours.secondOpenTo)
  );
}
