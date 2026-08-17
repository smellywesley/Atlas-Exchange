import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { createRequire } from "node:module";
import ts from "typescript";

const nativeRequire = createRequire(import.meta.url);
const modules = new Map();

function loadTypeScriptModule(filePath) {
  const resolvedPath = path.resolve(filePath);
  if (modules.has(resolvedPath)) return modules.get(resolvedPath).exports;

  const module = { exports: {} };
  modules.set(resolvedPath, module);
  const output = ts.transpileModule(fs.readFileSync(resolvedPath, "utf8"), {
    compilerOptions: {
      esModuleInterop: true,
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022
    }
  }).outputText;

  vm.runInNewContext(output, {
    module,
    exports: module.exports,
    process,
    console,
    require(specifier) {
      if (specifier.startsWith(".")) {
        const candidate = path.resolve(path.dirname(resolvedPath), specifier);
        return loadTypeScriptModule(path.extname(candidate) ? candidate : `${candidate}.ts`);
      }
      return nativeRequire(specifier);
    }
  });

  return module.exports;
}

const catalogue = loadTypeScriptModule("src/data/approved-module-mappings.ts");
const matcher = loadTypeScriptModule("src/lib/approved-module-mappings.ts");
const planEngine = loadTypeScriptModule("src/lib/plan-engine.ts");

const hkustProfile = {
  countryId: "hong-kong",
  universityName: "Hong Kong University of Science and Technology",
  universityPartnership: "faculty-level",
  monthlyBudgetSgd: 2300,
  stayLengthMonths: 4,
  housingPreference: "shared",
  travelStyle: "balanced",
  dietaryNeeds: [],
  plannedActivities: [],
  academicYear: "2026-2027",
  nusModuleCodes: ["CS2030"],
  startDate: "2026-09-01",
  endDate: "2026-12-20"
};

test("catalogue preserves every actionable approved source record", () => {
  assert.equal(catalogue.approvedModuleMappings.length, 1146);
  assert.equal(catalogue.approvedMappingSourceSummary[0].sourceRecordCount, 277);
  assert.equal(catalogue.approvedMappingSourceSummary[0].searchableRecordCount, 277);
  assert.equal(catalogue.approvedMappingSourceSummary[1].sourceRecordCount, 871);
  assert.equal(catalogue.approvedMappingSourceSummary[1].searchableRecordCount, 869);
});

test("HKUST CS2030 resolves to its confirmed COMP3021 equivalent", () => {
  const matches = matcher.findApprovedModuleMappings(
    "Hong Kong University of Science and Technology",
    "CS2030"
  );
  assert.ok(matches.some((mapping) => mapping.partnerCourses.some((course) => course.code === "COMP3021")));
  assert.ok(matches.every((mapping) => mapping.source.label === "HKUST.pdf"));
});

test("selected university and module flow into the canonical plan", () => {
  const { plan } = planEngine.buildPlanResponseForInput(hkustProfile);
  const module = plan.academics.modules[0];
  assert.equal(module.mappingStatus, "approved");
  assert.equal(module.approvalRequired, false);
  assert.ok(module.approvedMappings.some((mapping) =>
    mapping.partnerCourses.some((course) => course.code === "COMP3021")
  ));
});

test("an absent module remains visible as not found", () => {
  const { plan } = planEngine.buildPlanResponseForInput({
    ...hkustProfile,
    nusModuleCodes: ["CS1010"]
  });
  const module = plan.academics.modules[0];
  assert.equal(module.mappingStatus, "not-found");
  assert.equal(module.approvalRequired, true);
  assert.equal(module.approvedMappings.length, 0);
});
