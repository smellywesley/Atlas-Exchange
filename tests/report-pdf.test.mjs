import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { createRequire } from "node:module";
import ts from "typescript";
import { PDFDocument } from "pdf-lib";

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

  const execute = new Function("module", "exports", "require", output);
  execute(
    module,
    module.exports,
    (specifier) => {
      if (specifier.startsWith(".")) {
        const candidate = path.resolve(path.dirname(resolvedPath), specifier);
        return loadTypeScriptModule(path.extname(candidate) ? candidate : `${candidate}.ts`);
      }
      return nativeRequire(specifier);
    }
  );

  return module.exports;
}

const { buildPlanResponseForInput } = loadTypeScriptModule("src/lib/plan-engine.ts");
const { renderPlanPdf } = loadTypeScriptModule("src/lib/report-pdf.ts");

const profile = {
  countryId: "france",
  universityName: "INSA Lyon",
  monthlyBudgetSgd: 2300,
  stayLengthMonths: 4,
  housingPreference: "shared",
  travelStyle: "balanced",
  dietaryNeeds: [],
  plannedActivities: [],
  academicYear: "2025-2026",
  nusModuleCodes: ["CS1010S"],
  startDate: "2026-09-01",
  endDate: "2026-12-20"
};

test("detailed PDF preserves the synchronized destination and spans multiple pages", async () => {
  const { plan } = buildPlanResponseForInput(profile);
  const bytes = await renderPlanPdf(plan);
  const document = await PDFDocument.load(bytes);

  assert.equal(document.getTitle(), "INSA Lyon exchange plan");
  assert.ok(document.getPageCount() >= 4);
  assert.ok(bytes.length > 10_000);
});

test("detailed PDF accepts grounded OpenAI guidance without replacing plan facts", async () => {
  const { plan } = buildPlanResponseForInput(profile);
  const guidedPlan = {
    ...plan,
    aiGuidance: {
      provider: "openai",
      model: "test-model",
      promptVersion: "test-prompt",
      traceId: "test-trace",
      generatedAt: new Date().toISOString(),
      cached: false,
      summary: "OpenAI prioritized arrival logistics for INSA Lyon.",
      accommodationSummary: "Review the supplied accommodation options in order.",
      packingPriorities: plan.packing.documents.slice(0, 2),
      logisticsPriorities: plan.dailyLogistics.arrival.slice(0, 3),
      caveats: ["Facts remain deterministic."],
      evidenceSourceRefIds: plan.sources.slice(0, 2).map((source) => source.id)
    }
  };
  const bytes = await renderPlanPdf(guidedPlan);
  const document = await PDFDocument.load(bytes);

  assert.equal(document.getTitle(), "INSA Lyon exchange plan");
  assert.ok(document.getPageCount() >= 4);
});

test("PDF text normalization prevents unsupported university text from crashing export", async () => {
  const { plan } = buildPlanResponseForInput(profile);
  const unicodePlan = {
    ...plan,
    partnerUniversity: { ...plan.partnerUniversity, name: "Universit\u00e9 de Lyon \u2014 \u6771\u4eac" },
    sources: plan.sources.map((source, index) => index === 0
      ? { ...source, snippet: "Student guidance uses \u201csmart quotes\u201d and multilingual text: \u6771\u4eac." }
      : source)
  };

  const bytes = await renderPlanPdf(unicodePlan);
  const document = await PDFDocument.load(bytes);
  assert.ok(document.getPageCount() >= 4);
});

test("approved mapping evidence is carried into the generated report plan", async () => {
  const { plan } = buildPlanResponseForInput({
    ...profile,
    countryId: "hong-kong",
    universityName: "Hong Kong University of Science and Technology",
    universityPartnership: "faculty-level",
    nusModuleCodes: ["CS2030"]
  });
  assert.equal(plan.academics.modules[0].mappingStatus, "approved");
  assert.ok(plan.academics.modules[0].approvedMappings.some((mapping) =>
    mapping.partnerCourses.some((course) => course.code === "COMP3021")
  ));

  const bytes = await renderPlanPdf(plan);
  const document = await PDFDocument.load(bytes);
  assert.ok(document.getPageCount() >= 4);
  assert.ok(bytes.length > 10_000);
});
