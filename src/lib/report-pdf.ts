import { PDFDocument, PDFName, PDFString, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import type { DailyLogisticsItem, ExchangePlan, PackingItem } from "./schema";

const PAGE = { width: 595.28, height: 841.89, margin: 42 };
const COLORS = {
  ink: rgb(0.08, 0.13, 0.13),
  muted: rgb(0.35, 0.43, 0.44),
  accent: rgb(0.08, 0.54, 0.61),
  line: rgb(0.82, 0.87, 0.87),
  warning: rgb(0.98, 0.91, 0.68)
};

type PdfContext = {
  document: PDFDocument;
  page: PDFPage;
  regular: PDFFont;
  bold: PDFFont;
  y: number;
};

export async function renderPlanPdf(plan: ExchangePlan) {
  const document = await PDFDocument.create();
  const regular = await document.embedFont(StandardFonts.Helvetica);
  const bold = await document.embedFont(StandardFonts.HelveticaBold);
  const context: PdfContext = {
    document,
    page: document.addPage([PAGE.width, PAGE.height]),
    regular,
    bold,
    y: PAGE.height - PAGE.margin
  };

  drawText(context, "ATLAS EXCHANGE", { size: 9, color: COLORS.accent, font: bold });
  drawText(context, plan.partnerUniversity.name, { size: 22, color: COLORS.ink, font: bold, gapAfter: 4 });
  const dates = plan.profile.startDate && plan.profile.endDate
    ? `${plan.profile.startDate} to ${plan.profile.endDate}`
    : "Exchange dates need confirmation";
  drawText(context, `${plan.profile.destinationCity}, ${plan.profile.destinationCountry} | ${dates}`, {
    size: 9,
    color: COLORS.muted,
    gapAfter: 14
  });

  drawBox(context, "Verify live prices, availability, visa rules, and official deadlines before booking or departure.");

  section(context, "Executive brief");
  if (plan.aiGuidance) {
    drawText(context, "OPENAI-GROUNDED PRIORITY EDIT", {
      size: 8,
      color: COLORS.accent,
      font: bold,
      gapAfter: 4
    });
    paragraph(context, plan.aiGuidance.summary);
    paragraph(context, plan.aiGuidance.accommodationSummary);
    plan.aiGuidance.caveats.forEach((caveat) => bullet(context, caveat));
    row(context, "Model", plan.aiGuidance.model);
    row(context, "Evidence sources", String(plan.aiGuidance.evidenceSourceRefIds.length));
  } else {
    paragraph(context, "This export uses the deterministic Atlas plan. OpenAI guidance was not requested or was unavailable; no planning facts were invented to fill the gap.");
  }

  section(context, "Student planning profile");
  row(context, "Monthly budget", `SGD ${plan.profile.monthlyBudgetSgd.toLocaleString()}`);
  row(context, "Stay length", `${plan.profile.stayLengthMonths} months`);
  row(context, "Housing preference", plan.profile.housingPreference);
  row(context, "Travel style", plan.profile.travelStyle);
  row(context, "Home university", plan.profile.homeUniversity);

  section(context, "Monthly budget envelope");
  row(context, "Planning estimate", `SGD ${plan.budget.monthlyEstimateSgd.toLocaleString()}`);
  row(context, "Budget basis", plan.budget.basis.replace(/-/g, " "));
  row(context, "Confidence", plan.budget.confidence);
  Object.entries(plan.budget.categories).forEach(([category, amount]) => {
    row(context, titleCase(category), `SGD ${amount.toLocaleString()}`);
  });
  paragraph(context, plan.budget.notes.join(" "));

  section(context, "Visa and entry check");
  row(context, "Decision status", plan.visa.decision.replace(/-/g, " "));
  row(context, "Official-source status", plan.visa.reviewStatus.replace(/-/g, " "));
  paragraph(context, plan.visa.notices.join(" "));
  if (plan.visa.source) linkLine(context, plan.visa.source.url);

  section(context, "Approved academic module mappings");
  paragraph(context, plan.academics.notice);
  if (plan.academics.modules.length === 0) {
    paragraph(context, "No NUS module codes were supplied.");
  } else {
    plan.academics.modules.forEach((module) => {
      drawText(context, `${module.moduleCode}${module.title ? `: ${module.title}` : ""}`, {
        font: bold,
        size: 9
      });
      if (module.approvedMappings.length === 0) {
        paragraph(
          context,
          `Status: No approved mapping found for ${plan.partnerUniversity.name} in the supplied records. Manual verification is required.`
        );
      } else {
        row(context, "Status", "Approved");
        module.approvedMappings.forEach((mapping, index) => {
          const partnerCourses = mapping.partnerCourses
            .map((course) => course.display ?? [course.code, course.title].filter(Boolean).join(" "))
            .filter(Boolean)
            .join(" + ");
          const nusCourses = mapping.nusCourses
            .map((course) => [course.code, course.title].filter(Boolean).join(": "))
            .filter(Boolean)
            .join(" + ");
          subsection(context, `Approved equivalent ${index + 1}`);
          row(context, "Partner course", partnerCourses || "Course title unavailable in source");
          row(context, "NUS equivalent", nusCourses || module.moduleCode);
          if (mapping.faculty) row(context, "Faculty", mapping.faculty);
          paragraph(
            context,
            `Evidence: ${mapping.source.label}, ${mapping.source.locator}; source date ${mapping.source.date}. This record is treated as confirmed approved under the supplied project rule.`
          );
        });
      }
      paragraph(context, `NUSMods lookup: ${module.lookupStatus.replace(/-/g, " ")}.`);
      if (module.sourceUrl) linkLine(context, module.sourceUrl);
    });
  }

  section(context, "Cultural orientation");
  row(context, "Review status", plan.culture.reviewStatus.replace(/-/g, " "));
  paragraph(context, [
    ...plan.culture.etiquetteTips,
    ...plan.culture.transportNotes,
    ...plan.culture.paymentNotes,
    ...plan.culture.notices
  ].join(" "));
  if (plan.culture.source) linkLine(context, plan.culture.source.url);

  section(context, "Accommodation");
  paragraph(context, plan.accommodation.recommendationSummary);
  plan.accommodation.risks.forEach((risk) => bullet(context, `Risk: ${risk}`));
  if (plan.accommodation.rankedOptions.length === 0) {
    paragraph(context, "No accommodation route is ready.");
  }
  plan.accommodation.rankedOptions.forEach((option, index) => {
    subsection(context, `${index + 1}. ${option.title}`);
    const cost = option.estimatedMonthlyCostSgd !== undefined
      ? `SGD ${option.estimatedMonthlyCostSgd.toLocaleString()} per month`
      : "Live price needs checking";
    const commute = option.commuteMinutes !== undefined
      ? `${option.commuteMinutes} minute planning estimate`
      : "Live route needs checking";
    paragraph(context, `${cost} | ${commute} | ${option.status.replace(/-/g, " ")}`);
    option.rankingReasons.forEach((reason) => bullet(context, `Reason: ${reason}`));
    option.tradeoffs.forEach((tradeoff) => bullet(context, `Trade-off: ${tradeoff}`));
    linkLine(context, option.url);
    sourceLinks(context, plan, option.sourceRefIds);
  });

  section(context, "OpenAI-prioritized packing");
  if (plan.aiGuidance?.packingPriorities.length) {
    plan.aiGuidance.packingPriorities.forEach((item) => packingLine(context, item));
  } else {
    paragraph(context, "No AI packing prioritization was requested. Use the complete checklist below.");
  }

  section(context, "Complete packing checklist");
  Object.entries(plan.packing).forEach(([group, items]) => {
    subsection(context, titleCase(group));
    items.forEach((item) => packingLine(context, item));
  });

  section(context, "OpenAI-prioritized logistics");
  if (plan.aiGuidance?.logisticsPriorities.length) {
    plan.aiGuidance.logisticsPriorities.forEach((item) => logisticsLine(context, plan, item));
  } else {
    paragraph(context, "No AI logistics prioritization was requested. Use the complete arrival plan below.");
  }

  section(context, "Arrival and daily logistics");
  ([
    ["Arrival", plan.dailyLogistics.arrival],
    ["Week one", plan.dailyLogistics.weekOne],
    ["Ongoing", plan.dailyLogistics.ongoing]
  ] as const).forEach(([label, items]) => {
    subsection(context, label);
    items.forEach((item) => logisticsLine(context, plan, item));
  });
  subsection(context, "Parent assurance checks");
  plan.dailyLogistics.parentAssurance.forEach((item) => bullet(context, item));
  subsection(context, "Open questions before departure");
  plan.dailyLogistics.openQuestions.forEach((item) => bullet(context, item));

  section(context, "Deadlines and checks");
  plan.deadlines.forEach((item) => {
    subsection(context, item.title);
    paragraph(context, `${item.category} | ${item.urgency} urgency | ${item.dueDate ?? "Exact date needs official verification"}`);
    sourceLinks(context, plan, item.sourceRefIds);
  });

  section(context, "Local life: 20 live searches");
  paragraph(context, "These are destination-linked Google Maps searches, not claims that a specific venue is currently open, available, or highly rated. Review live ratings, hours, and routes before visiting.");
  plan.localLife.places.forEach((place) => {
    subsection(context, `${place.title} | ${place.category}`);
    paragraph(context, `${place.whyRecommended} | ${place.status.replace(/-/g, " ")}`);
    linkLine(context, place.mapsUrl);
    sourceLinks(context, plan, place.sourceRefIds);
  });

  section(context, "Sources");
  plan.sources.forEach((source) => {
    drawText(context, source.title, { font: bold, size: 8 });
    paragraph(context, `${source.provider} | ${source.confidence} confidence | discovery link generated ${source.fetchedAt}`);
    if (source.snippet) paragraph(context, source.snippet);
    linkLine(context, source.url);
  });

  drawText(context, `Generated ${plan.generatedAt}. Planning guidance only; not a booking or visa guarantee.`, {
    size: 7,
    color: COLORS.muted,
    gapBefore: 10
  });

  document.setTitle(`${plan.partnerUniversity.name} exchange plan`);
  document.setAuthor("Atlas Exchange");
  addPageFurniture(context, plan.partnerUniversity.name);
  return Buffer.from(await document.save());
}

function subsection(context: PdfContext, title: string) {
  ensureSpace(context, 26);
  drawText(context, title, { font: context.bold, size: 9.5, color: COLORS.ink, gapBefore: 4, gapAfter: 2 });
}

function bullet(context: PdfContext, text: string) {
  drawText(context, `- ${text}`, { size: 8.5, color: COLORS.muted, gapAfter: 3, indent: 8 });
}

function packingLine(context: PdfContext, item: PackingItem) {
  drawText(context, `[${item.priority.toUpperCase()}] ${item.label}`, {
    font: context.bold,
    size: 8.5,
    gapAfter: 2
  });
  paragraph(context, `${item.reason}${item.deadline ? ` Target: ${item.deadline}.` : ""}`);
}

function logisticsLine(context: PdfContext, plan: ExchangePlan, item: DailyLogisticsItem) {
  drawText(context, `${item.title} | ${item.timing.replace(/-/g, " ")}`, {
    font: context.bold,
    size: 8.5,
    gapAfter: 2
  });
  paragraph(context, item.detail);
  sourceLinks(context, plan, item.sourceRefIds);
}

function sourceLinks(context: PdfContext, plan: ExchangePlan, sourceRefIds: string[]) {
  const sources = plan.sources.filter((source) => sourceRefIds.includes(source.id));
  sources.forEach((source) => {
    drawText(context, `Source: ${source.title}`, { size: 7.5, color: COLORS.muted, gapAfter: 1 });
    linkLine(context, source.url);
  });
}

function addPageFurniture(context: PdfContext, universityName: string) {
  const pages = context.document.getPages();
  pages.forEach((page, index) => {
    page.drawText(safePdfText(`ATLAS EXCHANGE | ${universityName}`), {
      x: PAGE.margin,
      y: PAGE.height - 24,
      size: 6.5,
      font: context.bold,
      color: COLORS.muted
    });
    const label = `Page ${index + 1} of ${pages.length}`;
    page.drawText(label, {
      x: PAGE.width - PAGE.margin - context.regular.widthOfTextAtSize(label, 6.5),
      y: 20,
      size: 6.5,
      font: context.regular,
      color: COLORS.muted
    });
  });
}

function titleCase(value: string) {
  return value
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function section(context: PdfContext, title: string) {
  ensureSpace(context, 34);
  context.y -= 12;
  context.page.drawLine({
    start: { x: PAGE.margin, y: context.y + 8 },
    end: { x: PAGE.width - PAGE.margin, y: context.y + 8 },
    color: COLORS.line,
    thickness: 0.8
  });
  drawText(context, title, { font: context.bold, size: 12, color: COLORS.ink, gapAfter: 6 });
}

function row(context: PdfContext, label: string, value: string) {
  ensureSpace(context, 16);
  const safeLabel = safePdfText(label);
  const safeValue = safePdfText(value);
  context.page.drawText(safeLabel, { x: PAGE.margin, y: context.y, size: 8.5, font: context.regular, color: COLORS.muted });
  const valueWidth = context.bold.widthOfTextAtSize(safeValue, 8.5);
  context.page.drawText(safeValue, {
    x: Math.max(PAGE.margin + 180, PAGE.width - PAGE.margin - valueWidth),
    y: context.y,
    size: 8.5,
    font: context.bold,
    color: COLORS.ink
  });
  context.y -= 15;
}

function drawBox(context: PdfContext, text: string) {
  ensureSpace(context, 54);
  const lines = wrapText(text, context.regular, 9, PAGE.width - PAGE.margin * 2 - 18);
  const height = lines.length * 12 + 18;
  context.page.drawRectangle({ x: PAGE.margin, y: context.y - height + 8, width: PAGE.width - PAGE.margin * 2, height, color: COLORS.warning });
  context.y -= 5;
  lines.forEach((line) => drawText(context, line, { size: 9, gapAfter: 1, indent: 9 }));
  context.y -= 8;
}

function paragraph(context: PdfContext, text: string) {
  drawText(context, text, { size: 8.5, color: COLORS.muted, gapAfter: 5 });
}

function linkLine(context: PdfContext, url: string) {
  const size = 7.5;
  const label = `Open ${safeHostname(url)}`;
  ensureSpace(context, 16);
  context.page.drawText(label, {
    x: PAGE.margin,
    y: context.y,
    size,
    font: context.regular,
    color: COLORS.accent
  });
  const width = context.regular.widthOfTextAtSize(label, size);
  const annotation = context.document.context.register(context.document.context.obj({
    Type: PDFName.of("Annot"),
    Subtype: PDFName.of("Link"),
    Rect: [PAGE.margin, context.y - 2, PAGE.margin + width, context.y + size + 2],
    Border: [0, 0, 0],
    A: {
      Type: PDFName.of("Action"),
      S: PDFName.of("URI"),
      URI: PDFString.of(url)
    }
  }));
  context.page.node.addAnnot(annotation);
  context.y -= 16;
}

function safeHostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "source";
  }
}

function drawText(
  context: PdfContext,
  text: string,
  options: {
    size?: number;
    color?: ReturnType<typeof rgb>;
    font?: PDFFont;
    gapBefore?: number;
    gapAfter?: number;
    indent?: number;
  } = {}
) {
  const size = options.size ?? 9;
  const font = options.font ?? context.regular;
  const maxWidth = PAGE.width - PAGE.margin * 2 - (options.indent ?? 0);
  const lines = wrapText(safePdfText(text), font, size, maxWidth);
  const lineHeight = size * 1.35;
  ensureSpace(context, lines.length * lineHeight + (options.gapBefore ?? 0) + (options.gapAfter ?? 0));
  context.y -= options.gapBefore ?? 0;
  lines.forEach((line) => {
    context.page.drawText(line, {
      x: PAGE.margin + (options.indent ?? 0),
      y: context.y,
      size,
      font,
      color: options.color ?? COLORS.ink
    });
    context.y -= lineHeight;
  });
  context.y -= options.gapAfter ?? 0;
}

function ensureSpace(context: PdfContext, required: number) {
  if (context.y - required >= PAGE.margin) {
    return;
  }
  context.page = context.document.addPage([PAGE.width, PAGE.height]);
  context.y = PAGE.height - PAGE.margin;
}

function wrapText(text: string, font: PDFFont, size: number, maxWidth: number) {
  const words = text.replace(/\s+/g, " ").trim().split(" ");
  const lines: string[] = [];
  let line = "";

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      line = candidate;
      continue;
    }
    if (line) {
      lines.push(line);
    }
    line = word;
  }
  if (line) {
    lines.push(line);
  }
  return lines.length > 0 ? lines : [""];
}

function safePdfText(value: string) {
  return value
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/\u2026/g, "...")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\x20-\x7e]/g, "?");
}
