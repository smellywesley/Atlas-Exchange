import {
  approvedModuleMappings,
  type ApprovedModuleMappingRecord
} from "../data/approved-module-mappings";
import type { ApprovedModuleMapping } from "./schema";

const UNIVERSITY_ALIASES: Record<string, string> = {
  "epfl ecole polytechnique federale de lausanne": "epfl",
  "swiss federal institute of technology lausanne": "epfl",
  "insa lyon france": "insa lyon",
  "national institute of applied sciences of lyon": "insa lyon",
  "rheinisch westfalische technische hochschule aachen germany": "rwth aachen university",
  "korea advanced institute of science and technology": "kaist",
  "kaist international summer school": "kaist",
  "korea university international summer campus": "korea university",
  "yonsei university international summer school": "yonsei university",
  "university of western ontario": "western university",
  "university of california system wide": "university of california",
  "university of california berkeley": "university of california",
  "university of california davis": "university of california",
  "university of california los angeles": "university of california",
  "university of california riverside": "university of california",
  "university of california san diego": "university of california",
  "university of california irvine": "university of california"
};

const mappingIndex = buildMappingIndex(approvedModuleMappings);
const moduleCodeIndex = buildModuleCodeIndex(approvedModuleMappings);

export function findApprovedModuleMappings(
  partnerUniversityName: string,
  nusModuleCode: string
): ApprovedModuleMapping[] {
  const key = `${canonicalUniversityKey(partnerUniversityName)}:${normalizeModuleCode(nusModuleCode)}`;
  return (mappingIndex.get(key) ?? []).map(toPlanMapping);
}

export function getApprovedModuleCodeExamples(
  partnerUniversityName: string,
  limit = 6
): string[] {
  return (moduleCodeIndex.get(canonicalUniversityKey(partnerUniversityName)) ?? []).slice(0, limit);
}

export function canonicalUniversityKey(value: string) {
  const key = value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[\u2018\u2019']/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
  if (key.startsWith("university of california ")) return "university of california";
  return UNIVERSITY_ALIASES[key] ?? key;
}

function normalizeModuleCode(value: string) {
  return value.trim().toUpperCase().replace(/\s+/g, "");
}

function buildMappingIndex(records: ApprovedModuleMappingRecord[]) {
  const index = new Map<string, ApprovedModuleMappingRecord[]>();
  records.forEach((record) => {
    record.nusCourses.forEach((course) => {
      if (!course.code) return;
      const key = `${record.partnerUniversityKey}:${normalizeModuleCode(course.code)}`;
      const existing = index.get(key) ?? [];
      existing.push(record);
      index.set(key, existing);
    });
  });
  return index;
}

function buildModuleCodeIndex(records: ApprovedModuleMappingRecord[]) {
  const index = new Map<string, Set<string>>();
  records.forEach((record) => {
    const codes = index.get(record.partnerUniversityKey) ?? new Set<string>();
    record.nusCourses.forEach((course) => {
      if (course.code) codes.add(normalizeModuleCode(course.code));
    });
    index.set(record.partnerUniversityKey, codes);
  });
  return new Map(
    [...index.entries()].map(([university, codes]) => [university, [...codes].sort()])
  );
}

function toPlanMapping(record: ApprovedModuleMappingRecord): ApprovedModuleMapping {
  return {
    id: record.id,
    faculty: record.faculty,
    partnerUniversity: record.partnerUniversity,
    nusCourses: record.nusCourses,
    partnerCourses: record.partnerCourses,
    source: {
      id: record.sourceId,
      label: record.sourceLabel,
      date: record.sourceDate,
      locator: record.sourceLocator
    }
  };
}
