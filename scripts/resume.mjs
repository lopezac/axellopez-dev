import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { rename, rm, writeFile } from 'node:fs/promises';
import { buffer } from 'node:stream/consumers';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';
import { contacts, education, experience, personalProjects, profile, skills } from '../src/data/portfolio.ts';

const projects = personalProjects
  .toSorted((a, b) => (b.resumePriority ?? 0) - (a.resumePriority ?? 0))
  .slice(0, 3);

const ink = '#111827';
const accent = '#2563eb';
const margin = 42;
const doc = new PDFDocument({
  size: 'A4',
  margin,
  lang: 'en',
  info: {
    Author: profile.name,
    Title: `${profile.name} - ${profile.role}`,
    // PDFKit uses this timestamp in the document ID. Keep repeated builds identical.
    CreationDate: new Date('2026-12-12'),
  },
});

for (const weight of [400, 700]) {
  const font = import.meta.resolve(`@fontsource/instrument-sans/files/instrument-sans-latin-${weight}-normal.woff`);
  doc.registerFont(String(weight), fileURLToPath(font));
}

const right = doc.page.width - margin;
const width = right - margin;
const bottom = doc.page.height - margin;
const bodySize = 11;
const lineGap = projects.length ? 1.4 : 2.3;
const sectionGap = projects.length ? 14 : 21;
let y = margin;
let characterSpacing;

doc.on('pageAdded', () => {
  throw new Error('Resume exceeds one A4 page. Shorten the copy before rebuilding.');
});

function type(size = bodySize, weight = 400, color = ink) {
  // Instrument Sans has narrow spaces. Extra tracking preserves word boundaries in text extractors.
  characterSpacing = size * 0.015;
  doc.font(String(weight)).fontSize(size).fillColor(color);
}

function measure(text) {
  return doc.widthOfString(text, { characterSpacing });
}

function line(text, x, limit = right) {
  if (x + measure(text) > limit + 0.1) {
    throw new Error(`Shorten this resume line to fit the page: ${text}`);
  }
  doc.text(text, x, y, { lineBreak: false, characterSpacing });
}

function centered(text) {
  line(text, (doc.page.width - measure(text)) / 2);
}

function contactIcon(key, x) {
  doc.save().translate(x, y + 0.8).scale(0.5);
  if (key === 'portfolio') {
    doc.lineWidth(2).strokeColor(ink);
    doc.circle(12, 12, 10.8).stroke();
    doc.ellipse(12, 12, 4.7, 10.8).stroke();
    doc.moveTo(1.2, 12).lineTo(22.8, 12).stroke();
  } else {
    // The site's contact icons are single filled paths on a 24 × 24 canvas.
    const svg = readFileSync(new URL(`../src/assets/${key}.svg`, import.meta.url), 'utf8');
    const path = svg.match(/<path d="([^"]+)"/)?.[1];
    if (!path) throw new Error(`Missing contact icon path for ${key}`);
    doc.path(path).fill(ink);
  }
  doc.restore();
}

function header() {
  type(28, 700);
  centered(profile.name);
  y += 35;
  type(15, 700, accent);
  centered(profile.role);
  y += 26;
  type(10.5);
  const links = Object.entries(contacts);
  const gap = 18;
  const widths = links.map(([, contact]) => 17 + measure(contact.text));
  const total = widths.reduce((sum, value) => sum + value) + gap * (links.length - 1);
  let x = (doc.page.width - total) / 2;
  for (const [index, [key, contact]] of links.entries()) {
    contactIcon(key, x);
    line(contact.text, x + 17);
    doc.link(x, y - 2, widths[index], 18, contact.href);
    x += widths[index] + gap;
  }
  y += 15;
}

function section(title) {
  y += sectionGap;
  type(14, 700, accent);
  line(title, margin);
  doc.moveTo(margin + measure(title) + 10, y + 10)
    .lineTo(right, y + 10).strokeOpacity(0.45).lineWidth(0.65).stroke(accent);
  y += 23;
}

function entry(title, startLabel) {
  const period = `${startLabel} – Present`;
  type();
  const dateX = right - measure(period);
  type(12, 700);
  line(title, margin, dateX - 10);
  type();
  line(period, dateX);
  y += 19;
}

function paragraph(text, indent = 0) {
  type();
  doc.text(text, margin + indent, y, { width: width - indent, lineGap, characterSpacing });
  y = doc.y;
}

header();
section('Professional Summary');
paragraph(profile.resumeSummary);

section('Experience');
entry(experience.company, experience.startLabel);
for (const bullet of experience.cases.flatMap(item => item.bullets)) {
  y += projects.length ? 5 : 9;
  line('•', margin + 1);
  paragraph(bullet, 13);
}

section('Skills');
for (const { label, items } of skills) {
  type(bodySize, 700);
  line(label, margin);
  type();
  line(items.join(', '), margin + 108);
  y += projects.length ? 17 : 19;
}

if (projects.length) {
  section('Projects');
  for (const project of projects) {
    type(bodySize, 700);
    line(project.title, margin);
    const titleWidth = measure(project.title);
    doc.link(margin, y, titleWidth, 15, project.demo ?? project.repository);
    type();
    line(`${project.resumeSummary} · ${project.technologies.join(', ')}`, margin + titleWidth + 8);
    y += 18;
  }
}

section('Education');
entry(`${education.university}, ${education.faculty}`, education.startLabel);
line(education.degree, margin);
if (y + doc.currentLineHeight() > bottom) {
  throw new Error('Resume exceeds the bottom margin. Shorten the copy before rebuilding.');
}

doc.end();
const pdf = await buffer(doc);
const output = new URL('../public/resume.pdf', import.meta.url);
const temporary = new URL(`resume-${randomUUID()}.tmp`, output);
try {
  await writeFile(temporary, pdf);
  await rename(temporary, output);
} finally {
  await rm(temporary, { force: true });
}
