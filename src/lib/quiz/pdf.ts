// Turns a plan into a downloadable PDF with clickable links and tickable packing boxes.
// It's built from the same Plan data as the results page, so rule changes show up here too.
// jsPDF is loaded only when someone clicks "Download PDF", so it doesn't slow the page down.

import type { Plan } from "./plan";

type Rgb = [number, number, number];

const COLOR = {
  ink: [15, 23, 42] as Rgb, // #0F172A, the site background, used as text on white
  muted: [71, 85, 105] as Rgb,
  line: [203, 213, 225] as Rgb,
  link: [79, 70, 229] as Rgb, // a darker indigo than #818CF8, readable on white
  primary: [129, 140, 248] as Rgb, // #818CF8
  green: [5, 150, 105] as Rgb,
  pink: [219, 39, 119] as Rgb,
  bandText: [226, 232, 240] as Rgb, // #E2E8F0
  needleNorth: [244, 114, 182] as Rgb, // #F472B6, the logo's compass needle
  needleSouth: [52, 211, 153] as Rgb, // #34D399
};

const PAGE = { width: 210, height: 297, margin: 18, footer: 16 };
const CONTENT = PAGE.width - PAGE.margin * 2;
const PT_TO_MM = 0.3528;

export interface PdfOptions {
  /** Link to the planner, put in the footer of every page. */
  siteUrl: string;
}

/** Builds the PDF and starts the download. */
export async function downloadPlanPdf(plan: Plan, options: PdfOptions): Promise<void> {
  const doc = await createPlanPdf(plan, options);
  doc.save(pdfFileName(plan));
}

export function pdfFileName(plan: Plan): string {
  return `black-holiday-${plan.selectedId ?? "plan"}.pdf`;
}

export async function createPlanPdf(plan: Plan, { siteUrl }: PdfOptions) {
  const { jsPDF, AcroFormCheckBox } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  doc.setDocumentProperties({
    title: clean(plan.title),
    subject: "Metal festival plan",
    creator: "Black Holiday",
  });
  doc.setLanguage("en-GB");

  let y = 0;

  /* ---------- Drawing helpers ---------- */

  const lineHeight = (size: number) => size * PT_TO_MM * 1.4;

  function newPage() {
    doc.addPage();
    y = PAGE.margin;
  }

  function ensureSpace(height: number) {
    if (y + height > PAGE.height - PAGE.margin - PAGE.footer) newPage();
  }

  function setFont(size: number, style: "normal" | "bold" = "normal", color: Rgb = COLOR.ink) {
    doc.setFont("helvetica", style);
    doc.setFontSize(size);
    doc.setTextColor(...color);
  }

  /** Writes wrapped text and moves down. Returns the lines it used. */
  function paragraph(
    text: string,
    { size = 10, style = "normal", color = COLOR.ink, indent = 0, width = CONTENT - indent, after = 1.5 } = {} as {
      size?: number;
      style?: "normal" | "bold";
      color?: Rgb;
      indent?: number;
      width?: number;
      after?: number;
    },
  ): string[] {
    setFont(size, style, color);
    const lines: string[] = doc.splitTextToSize(clean(text), width);
    const lh = lineHeight(size);
    for (const line of lines) {
      ensureSpace(lh);
      doc.text(line, PAGE.margin + indent, y + size * PT_TO_MM);
      y += lh;
    }
    y += after;
    return lines;
  }

  function sectionTitle(title: string) {
    ensureSpace(18);
    y += 4;
    doc.setFillColor(...COLOR.primary);
    doc.rect(PAGE.margin, y + 0.6, 1.4, 5.2, "F");
    setFont(14, "bold");
    doc.text(clean(title), PAGE.margin + 4, y + 5);
    y += 10;
  }

  function smallLabel(text: string, color: Rgb) {
    ensureSpace(8);
    setFont(9, "bold", color);
    doc.text(clean(text), PAGE.margin + 4, y + 2.8);
    y += 4.8;
  }

  /** A bullet list; `marker` is drawn in `color` in front of each item. */
  function list(items: string[], { marker = "•", color = COLOR.muted, indent = 4 } = {}) {
    for (const item of items) {
      const size = 9.5;
      setFont(size, "normal");
      const lines: string[] = doc.splitTextToSize(clean(item), CONTENT - indent - 5);
      ensureSpace(lineHeight(size) * Math.min(lines.length, 2));
      setFont(size, "bold", color);
      doc.text(marker, PAGE.margin + indent, y + size * PT_TO_MM);
      setFont(size, "normal");
      for (const line of lines) {
        ensureSpace(lineHeight(size));
        doc.text(line, PAGE.margin + indent + 5, y + size * PT_TO_MM);
        y += lineHeight(size);
      }
      y += 0.8;
    }
  }

  /** Text that opens a website when clicked, with a small arrow after it. */
  function linkText(text: string, url: string, x: number, baseline: number, size: number, style: "normal" | "bold") {
    setFont(size, style, COLOR.link);
    const label = clean(text);
    doc.textWithLink(label, x, baseline, { url });
    const width = doc.getTextWidth(label);
    doc.setDrawColor(...COLOR.link);
    doc.setLineWidth(0.2);
    doc.line(x, baseline + 0.8, x + width, baseline + 0.8);
    return width;
  }

  /**
   * The logo mark from components/Logo.tsx, for the dark header band: the gaps between
   * the parts are drawn in the band's colour. `left`, `top` and `height` are in mm.
   */
  function drawLogo(left: number, top: number, height: number) {
    const scale = height / 154;
    const x = (value: number) => left + (value - 12) * scale;
    const at = (value: number) => top + (value - 2) * scale;
    const scaled = (points: number[][]) => points.map((point) => point.map((value) => value * scale));

    const finger = (fx: number, from: number, to: number, width: number) => {
      doc.setLineWidth(width * scale);
      doc.line(x(fx), at(from), x(fx), at(to));
    };
    const thumb = (width: number, color: Rgb) => {
      doc.setDrawColor(...color);
      doc.setLineWidth(width * scale);
      doc.lines(scaled([[0, -15, 6, -21, 17, -21], [25, 0]]), x(37), at(98), [1, 1], "S");
    };
    const disc = (radius: number, color: Rgb) => {
      doc.setFillColor(...color);
      doc.circle(x(60), at(128), radius * scale, "F");
    };
    const needle = (points: number[][], color: Rgb) => {
      const angle = (35 * Math.PI) / 180;
      const [a, b, c] = points.map(([dx, dy]) => [
        x(60 + dx * Math.cos(angle) - dy * Math.sin(angle)),
        at(128 + dx * Math.sin(angle) + dy * Math.cos(angle)),
      ]);
      doc.setFillColor(...color);
      doc.triangle(a[0], a[1], b[0], b[1], c[0], c[1], "F");
    };

    // Hand
    doc.setLineCap("round");
    doc.setDrawColor(...COLOR.bandText);
    doc.setFillColor(...COLOR.bandText);
    finger(23.5, 13, 90, 19);
    finger(96.5, 13, 90, 19);
    const palm = [[92, 0], [0, 22], [0, 20, -10, 36, -24, 48], [-44, 0], [-14, -12, -24, -28, -24, -48]];
    doc.lines(scaled(palm), x(14), at(76), [1, 1], "F", true);
    finger(50, 45, 72, 15);
    finger(70, 45, 72, 15);
    thumb(26, COLOR.ink);
    thumb(16, COLOR.bandText);
    doc.setLineCap("butt");

    // Compass
    disc(32, COLOR.ink);
    disc(27, COLOR.primary);
    disc(22, COLOR.ink);
    needle([[0, -19], [7, 0], [-7, 0]], COLOR.needleNorth);
    needle([[0, 19], [-7, 0], [7, 0]], COLOR.needleSouth);
  }

  /* ---------- Header band ---------- */

  doc.setFillColor(...COLOR.ink);
  doc.rect(0, 0, PAGE.width, 26, "F");
  drawLogo(PAGE.margin, 4.5, 17);
  setFont(13, "bold", COLOR.bandText);
  doc.text("Black Holiday", PAGE.margin + 13.5, 14.6);
  setFont(8.5, "normal", COLOR.bandText);
  const made = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  doc.text(`Your festival plan, made ${made}`, PAGE.width - PAGE.margin, 14.4, { align: "right" });
  y = 36;

  /* ---------- Title, summary and answers ---------- */

  paragraph(plan.title, { size: 20, style: "bold", after: 2 });
  paragraph(plan.blurb, { size: 10.5, color: COLOR.muted, after: 4 });

  // Answers as two columns of "Label: value".
  const colWidth = CONTENT / 2;
  const factSize = 9;
  for (let i = 0; i < plan.facts.length; i += 2) {
    const row = plan.facts.slice(i, i + 2);
    const heights = row.map((fact) => {
      setFont(factSize);
      return doc.splitTextToSize(clean(`${fact.label}: ${fact.value}`), colWidth - 4).length;
    });
    const rowHeight = Math.max(...heights) * lineHeight(factSize);
    ensureSpace(rowHeight);
    row.forEach((fact, col) => {
      const x = PAGE.margin + col * colWidth;
      setFont(factSize, "bold", COLOR.muted);
      const label = `${clean(fact.label)}: `;
      doc.text(label, x, y + factSize * PT_TO_MM);
      const labelWidth = doc.getTextWidth(label);
      setFont(factSize, "normal");
      const lines: string[] = doc.splitTextToSize(clean(fact.value), colWidth - 4 - labelWidth);
      lines.forEach((line, n) => doc.text(line, x + labelWidth, y + factSize * PT_TO_MM + n * lineHeight(factSize)));
    });
    y += rowHeight + 1;
  }
  y += 3;

  if (plan.warnings.length > 0) {
    sectionTitle("Heads-up");
    list(plan.warnings, { marker: "•", color: COLOR.pink });
  }

  /* ---------- Festivals ---------- */

  sectionTitle("Festivals for you");
  if (plan.festivals.note) paragraph(plan.festivals.note, { size: 9.5, color: COLOR.muted, indent: 4, after: 3 });

  plan.festivals.picks.forEach((pick, index) => {
    const { festival } = pick;
    const selected = festival.id === plan.selectedId;
    ensureSpace(30);

    const rank = selected ? "Your plan" : index === 0 ? "Top pick" : pick.exact ? `Option ${index + 1}` : "Close match";
    smallLabel(rank, selected ? COLOR.green : COLOR.pink);

    const size = 12.5;
    const baseline = y + size * PT_TO_MM;
    const width = linkText(festival.name, festival.url, PAGE.margin + 4, baseline, size, "bold");
    setFont(8.5, "normal", COLOR.link);
    doc.textWithLink("official website", PAGE.margin + 4 + width + 3, baseline, { url: festival.url });
    y += lineHeight(size) + 0.5;

    const facts = [
      `${festival.city}, ${pick.countryLabel}`,
      `usually ${pick.monthsLabel}`,
      `about ${festival.days} days`,
      festival.camping ? "campsite" : "no campsite",
    ];
    paragraph(facts.join("  |  "), { size: 9, color: COLOR.muted, indent: 4, after: 1.5 });
    if (pick.reasons.length > 0) list(pick.reasons, { marker: "+", color: COLOR.green });
    if (pick.watchOuts.length > 0) list(pick.watchOuts, { marker: "–", color: COLOR.pink });
    y += 3;
  });
  paragraph(
    "Months are when each festival usually happens. Dates, line-ups and prices change every year, so check the festival's official website (click its name) before you book.",
    { size: 8.5, color: COLOR.muted, indent: 4, after: 2 },
  );

  /* ---------- Getting there ---------- */

  sectionTitle("Getting there");
  paragraph("Per person, return trip.", { size: 9, color: COLOR.muted, indent: 4, after: 2 });
  for (const option of plan.travel) {
    ensureSpace(14);
    const size = 11;
    setFont(size, "bold");
    const baseline = y + size * PT_TO_MM;
    doc.text(clean(option.label), PAGE.margin + 4, baseline);
    let x = PAGE.margin + 4 + doc.getTextWidth(clean(option.label)) + 3;

    const tags: [string, Rgb][] = [];
    if (option.recommended) tags.push([plan.travelChosen ? "Your choice" : "In the budget", COLOR.green]);
    if (option.cheapest && !option.added) tags.push(["Cheapest", COLOR.muted]);
    if (option.added) tags.push(["Added: only way there", COLOR.pink]);
    if (!option.realistic) tags.push(["Not possible", COLOR.pink]);
    for (const [tag, color] of tags) {
      setFont(9, "bold", color);
      doc.text(tag, x, baseline);
      x += doc.getTextWidth(tag) + 4;
    }

    setFont(9.5, "normal", COLOR.ink);
    const cost = option.realistic ? `about €${option.cost}` : "-";
    doc.text(`${cost}   ${clean(option.time)}`, PAGE.width - PAGE.margin, baseline, { align: "right" });
    y += lineHeight(size) + 0.5;

    // Full details for the option in the budget; one line for the others.
    if (option.recommended || !option.realistic) {
      if (option.pros.length > 0) list(option.pros, { marker: "+", color: COLOR.green });
      if (option.cons.length > 0) list(option.cons, { marker: "–", color: COLOR.pink });
      if (option.tips.length > 0) list(option.tips, { marker: "•", color: COLOR.link });
    } else if (option.pros[0]) {
      paragraph(option.pros.slice(0, 2).join(". ") + ".", { size: 9, color: COLOR.muted, indent: 4, after: 1 });
    }
    y += 2.5;
  }

  /* ---------- Budget ---------- */

  sectionTitle("Budget per person");
  for (const line of plan.budget.lines) {
    const size = 10;
    setFont(size);
    const noteLines: string[] = line.note ? doc.splitTextToSize(clean(line.note), CONTENT - 40) : [];
    ensureSpace(lineHeight(size) + noteLines.length * lineHeight(8) + 3);
    doc.text(clean(line.label), PAGE.margin + 4, y + size * PT_TO_MM);
    setFont(size, "bold");
    doc.text(`€${line.amount}`, PAGE.width - PAGE.margin, y + size * PT_TO_MM, { align: "right" });
    y += lineHeight(size);
    if (noteLines.length > 0) {
      setFont(8, "normal", COLOR.muted);
      for (const note of noteLines) {
        doc.text(note, PAGE.margin + 4, y + 8 * PT_TO_MM);
        y += lineHeight(8);
      }
    }
    y += 1.2;
    doc.setDrawColor(...COLOR.line);
    doc.setLineWidth(0.15);
    doc.line(PAGE.margin + 4, y, PAGE.width - PAGE.margin, y);
    y += 2;
  }
  ensureSpace(10);
  setFont(11, "bold");
  doc.text("Estimated total", PAGE.margin + 4, y + 11 * PT_TO_MM);
  const total = plan.budget.limit ? `€${plan.budget.total} of €${plan.budget.limit}` : `€${plan.budget.total}`;
  doc.text(total, PAGE.width - PAGE.margin, y + 11 * PT_TO_MM, { align: "right" });
  y += lineHeight(11) + 2;
  paragraph(plan.budget.message, { size: 9.5, color: COLOR.muted, indent: 4, after: 2 });
  if (plan.budget.savings.length > 0) {
    smallLabel("Ways to save", COLOR.green);
    list(plan.budget.savings, { marker: "+", color: COLOR.green });
  }

  /* ---------- Timeline ---------- */

  sectionTitle("Timeline");
  for (const step of plan.timeline) {
    const size = 9.5;
    setFont(size);
    const lines: string[] = doc.splitTextToSize(clean(step.what), CONTENT - 46);
    ensureSpace(lines.length * lineHeight(size) + 2);
    setFont(size, "bold", COLOR.link);
    doc.text(clean(step.when), PAGE.margin + 4, y + size * PT_TO_MM);
    setFont(size);
    lines.forEach((line, n) => doc.text(line, PAGE.margin + 46, y + size * PT_TO_MM + n * lineHeight(size)));
    y += lines.length * lineHeight(size) + 2;
  }

  /* ---------- Crew tips ---------- */

  if (plan.crewTips.length > 0) {
    sectionTitle("Crew tips");
    list(plan.crewTips, { marker: "+", color: COLOR.green });
  }

  /* ---------- Packing checklist (tickable) ---------- */

  sectionTitle("Packing checklist");
  paragraph("Tick things off as you pack. Your PDF app keeps the ticks when you save the file.", {
    size: 9,
    color: COLOR.muted,
    indent: 4,
    after: 2,
  });
  let boxNumber = 0;
  for (const group of plan.packing) {
    ensureSpace(14);
    smallLabel(group.group, COLOR.link);
    for (const item of group.items) {
      const size = 9.5;
      setFont(size);
      const lines: string[] = doc.splitTextToSize(clean(item), CONTENT - 14);
      const height = Math.max(lines.length * lineHeight(size), 5);
      ensureSpace(height + 1.5);

      const box = { x: PAGE.margin + 4, y: y + 0.2, size: 4 };
      doc.setDrawColor(...COLOR.muted);
      doc.setLineWidth(0.3);
      doc.roundedRect(box.x, box.y, box.size, box.size, 0.6, 0.6, "S");
      const checkbox = new AcroFormCheckBox();
      checkbox.fieldName = `packing_${++boxNumber}`;
      checkbox.x = box.x;
      checkbox.y = box.y;
      checkbox.width = box.size;
      checkbox.height = box.size;
      // Start unticked: both the stored value and the drawn state say "Off".
      checkbox.value = "Off";
      checkbox.appearanceState = "Off";
      doc.addField(checkbox);

      setFont(size);
      lines.forEach((line, n) => doc.text(line, PAGE.margin + 11, y + size * PT_TO_MM + n * lineHeight(size)));
      y += height + 1.5;
    }
    y += 2;
  }

  /* ---------- Footer on every page ---------- */

  const pages = doc.getNumberOfPages();
  for (let page = 1; page <= pages; page++) {
    doc.setPage(page);
    const footerY = PAGE.height - 10;
    doc.setDrawColor(...COLOR.line);
    doc.setLineWidth(0.2);
    doc.line(PAGE.margin, footerY - 5, PAGE.width - PAGE.margin, footerY - 5);
    setFont(8, "normal", COLOR.muted);
    doc.text("Made with Black Holiday. See you in the pit.", PAGE.margin, footerY);
    const planLabel = "Make a new plan";
    const labelWidth = doc.getTextWidth(planLabel);
    const pageLabel = `Page ${page} of ${pages}`;
    doc.text(pageLabel, PAGE.width - PAGE.margin, footerY, { align: "right" });
    const linkX = PAGE.width - PAGE.margin - doc.getTextWidth(pageLabel) - 8 - labelWidth;
    linkText(planLabel, siteUrl, linkX, footerY, 8, "normal");
  }
  doc.setPage(1);

  return doc;
}

/**
 * The PDF's built-in fonts only cover Western European letters. Anything else loses its
 * accent (Râșnov becomes Râsnov) or is swapped for a plain stand-in, instead of showing as junk.
 */
function clean(text: string): string {
  const WIN_ANSI_EXTRA = "€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ";
  const fits = (char: string) => {
    const code = char.codePointAt(0) ?? 0;
    return (code >= 32 && code < 127) || (code >= 160 && code <= 255) || WIN_ANSI_EXTRA.includes(char);
  };
  const standIns: Record<string, string> = { "→": "->", "←": "<-", "↗": "", "✓": "", "−": "-", "≈": "~" };
  let out = "";
  for (const char of text) {
    if (fits(char)) out += char;
    else if (char in standIns) out += standIns[char];
    else {
      const plain = char.normalize("NFD").replace(/[\u0300-\u036f\u0326\u0327]/g, "");
      out += [...plain].every(fits) ? plain : "?";
    }
  }
  return out;
}
