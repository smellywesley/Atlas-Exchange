import {
  getUniversityCoordinates,
  type SearchableExchangeUniversity
} from "./exchange-map-data";

// Only these existing entries are campus-level coordinates. The globe helper
// intentionally offsets all other markers, so they must not enter a data API.
const exactCoordinateNames = new Set([
  "university college london",
  "king's college london",
  "imperial college london",
  "london school of economics",
  "university of edinburgh",
  "university of cambridge",
  "university of oxford",
  "seoul national university",
  "yonsei university",
  "korea university",
  "kaist",
  "postech",
  "university of tokyo",
  "waseda university",
  "keio university",
  "kyoto university",
  "university of osaka",
  "peking university",
  "tsinghua university",
  "fudan university",
  "shanghai jiao tong university",
  "university of hong kong",
  "national taiwan university",
  "university of sydney",
  "university of melbourne",
  "eth zurich",
  "epfl",
  "delft university of technology",
  "university of amsterdam",
  "sciences po",
  "technical university of munich",
  "princeton university",
  "university of pennsylvania",
  "cornell university",
  "boston university",
  "georgetown university",
  "new york university",
  "university of southern california",
  "university of washington, seattle",
  "stanford university",
  "university of toronto",
  "university of british columbia",
  "mcgill university",
  "fgv eaesp",
  "universidade de sao paulo"
]);

export function getVerifiedCatalogueCoordinates(
  university: SearchableExchangeUniversity
) {
  if (!exactCoordinateNames.has(university.name.toLowerCase())) {
    return null;
  }

  return getUniversityCoordinates(university, university.country, university.index);
}

export function hasVerifiedCatalogueCoordinates(universityName: string) {
  return exactCoordinateNames.has(universityName.toLowerCase());
}
