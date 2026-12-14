const SEASONS = ["spring", "summer", "fall"] as const;

/**
 * Seasons are 4-month bands: spring = Jan to Apr, summer = May to Aug,
 * fall = Sep to Dec. The badge always names the next two seasons:
 *   during fall   -> "spring/summer 2027"
 *   during spring -> "summer/fall 2027"
 *   during summer -> "fall 2027/spring 2028"
 */
export function getOpenToLabel(date: Date = new Date()): string {
  const month = date.getMonth();
  const year = date.getFullYear();
  const current = month <= 3 ? 0 : month <= 7 ? 1 : 2;

  const first = (current + 1) % 3;
  const second = (current + 2) % 3;
  const firstYear = current === 2 ? year + 1 : year;
  const secondYear = second < first ? firstYear + 1 : firstYear;

  if (firstYear === secondYear) {
    return `${SEASONS[first]}/${SEASONS[second]} ${firstYear}`;
  }
  return `${SEASONS[first]} ${firstYear}/${SEASONS[second]} ${secondYear}`;
}
