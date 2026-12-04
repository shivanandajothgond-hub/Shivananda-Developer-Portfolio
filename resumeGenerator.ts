import { EDUCATION_RECORD, PROFILE, PROJECTS, SKILLS } from '../data/portfolioData';

function sanitizePdfText(input: string): string {
  return input
    .replace(/·/g, '|')
    .replace(/—/g, '-')
    .replace(/–/g, '-')
    .replace(/₹/g, 'INR ')
    .replace(/[^\x20-\x7E]/g, '')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapTextLines(text: string, maxChars: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function buildResumePdfBytes(): Uint8Array {
  const ops: string[] = [];
  const left = 48;
  let y = 744;

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    size: number,
    font: 'F1' | 'F2',
    rgb: [number, number, number] = [0.06, 0.09, 0.16]
  ) => {
    const safe = sanitizePdfText(text);
    ops.push(
      `BT /${font} ${size} Tf ${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg 1 0 0 1 ${x} ${yPos} Tm (${safe}) Tj ET`
    );
  };

  const drawRule = (yPos: number, thickness = 0.75, rgb: [number, number, number] = [0.85, 0.88, 0.92]) => {
    ops.push(
      `q ${thickness} w ${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} RG ${left} ${yPos} m 564 ${yPos} l S Q`
    );
  };

  // Header
  drawText(PROFILE.name, left, y, 22, 'F2', [0.04, 0.07, 0.14]);
  y -= 18;
  drawText(`${PROFILE.role} | ${EDUCATION_RECORD.degree}`, left, y, 10.5, 'F1', [0.22, 0.28, 0.38]);
  y -= 14;
  drawText(
    `${PROFILE.location} | ${PROFILE.placeholders.email} | ${PROFILE.placeholders.phone}`,
    left,
    y,
    9.5,
    'F1',
    [0.35, 0.42, 0.52]
  );
  y -= 12;
  drawText(
    `${PROFILE.placeholders.github} | ${PROFILE.placeholders.linkedin}`,
    left,
    y,
    9.5,
    'F1',
    [0.35, 0.42, 0.52]
  );
  y -= 10;
  drawRule(y, 1.5, [0.15, 0.39, 0.92]);
  y -= 20;

  const addSectionTitle = (title: string) => {
    drawText(title.toUpperCase(), left, y, 10, 'F2', [0.12, 0.31, 0.85]);
    y -= 5;
    drawRule(y, 0.6, [0.85, 0.88, 0.93]);
    y -= 14;
  };

  // Summary
  addSectionTitle('Career Summary');
  const summaryLines = wrapTextLines(
    `Computer Science and Engineering undergraduate (Class of ${PROFILE.graduationYear}, CGPA ${PROFILE.cgpa}/${PROFILE.cgpaScale}) at ${PROFILE.university}, based in ${PROFILE.location}. Strong foundation in core programming with C and Python, responsive web development using HTML, CSS, and JavaScript, and relational database design with MySQL.`,
    92
  );
  for (const line of summaryLines) {
    drawText(line, left, y, 9.8, 'F1', [0.18, 0.23, 0.31]);
    y -= 13;
  }
  y -= 8;

  // Education
  addSectionTitle('Education');
  drawText(EDUCATION_RECORD.institution, left, y, 10.5, 'F2', [0.06, 0.09, 0.16]);
  drawText(`Graduation: ${EDUCATION_RECORD.graduationYear}`, 465, y, 9.5, 'F1', [0.3, 0.36, 0.46]);
  y -= 14;
  drawText(EDUCATION_RECORD.degree, left, y, 9.8, 'F1', [0.2, 0.26, 0.35]);
  drawText(`CGPA: ${EDUCATION_RECORD.cgpa} / ${PROFILE.cgpaScale}`, 465, y, 9.8, 'F2', [0.12, 0.31, 0.85]);
  y -= 14;
  const courseworkLines = wrapTextLines(`Coursework: ${EDUCATION_RECORD.coursework.join(', ')}`, 92);
  for (const line of courseworkLines) {
    drawText(line, left, y, 9.2, 'F1', [0.32, 0.38, 0.48]);
    y -= 12.5;
  }
  y -= 8;

  // Technical Skills
  addSectionTitle('Technical Skills');
  drawText(`Core Stack: ${SKILLS.map((s) => s.name).join(' | ')}`, left, y, 10, 'F2', [0.08, 0.12, 0.2]);
  y -= 14;
  for (const skill of SKILLS) {
    const line = `${skill.name} (${skill.category}): ${skill.focusAreas.join(', ')}`;
    drawText(line, left, y, 9.2, 'F1', [0.22, 0.28, 0.38]);
    y -= 12.5;
  }
  y -= 8;

  // Projects
  addSectionTitle('Projects');
  for (const project of PROJECTS) {
    drawText(project.title, left, y, 10.5, 'F2', [0.06, 0.09, 0.16]);
    drawText(project.stack.join(' | '), 390, y, 9, 'F1', [0.12, 0.31, 0.85]);
    y -= 13;

    const projSummaryLines = wrapTextLines(project.summary, 92);
    for (const line of projSummaryLines) {
      drawText(line, left, y, 9.2, 'F1', [0.22, 0.28, 0.38]);
      y -= 12;
    }

    for (const highlight of project.highlights.slice(0, 2)) {
      const bulletLines = wrapTextLines(`- ${highlight}`, 88);
      for (const bLine of bulletLines) {
        drawText(bLine, left + 8, y, 9, 'F1', [0.3, 0.36, 0.45]);
        y -= 11.5;
      }
    }
    y -= 8;
  }

  // Footer note
  y = Math.max(y - 4, 42);
  drawRule(y + 10, 0.5, [0.85, 0.88, 0.92]);
  drawText(
    'Note: Replace placeholder email, phone, and profile links with your active details before sharing.',
    left,
    y - 2,
    8.5,
    'F1',
    [0.45, 0.5, 0.58]
  );

  const streamContent = ops.join('\n');
  const encoder = new TextEncoder();
  const streamBytes = encoder.encode(streamContent);

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  }

  const xrefOffset = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return encoder.encode(pdf);
}

export function buildResumeHtmlDocument(): string {
  const skillNames = SKILLS.map((s) => s.name).join(' · ');

  const projectBlocks = PROJECTS.map(
    (p) => `
      <div class="item">
        <div class="item-header">
          <strong>${p.title}</strong>
          <span class="meta">${p.stack.join(' · ')}</span>
        </div>
        <p>${p.summary}</p>
        <ul>
          ${p.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
      </div>
    `
  ).join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${PROFILE.name} — Resume</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #0f172a;
      background: #ffffff;
      max-width: 820px;
      margin: 40px auto;
      padding: 0 28px;
      line-height: 1.55;
      font-size: 14px;
    }
    header {
      border-bottom: 2px solid #2563eb;
      padding-bottom: 16px;
      margin-bottom: 24px;
    }
    h1 {
      margin: 0 0 4px 0;
      font-size: 28px;
      letter-spacing: -0.02em;
    }
    .subtitle {
      color: #334155;
      font-size: 15px;
      font-weight: 500;
      margin: 0 0 8px 0;
    }
    .contact-line {
      color: #475569;
      font-size: 13px;
    }
    section { margin-bottom: 22px; }
    h2 {
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #1d4ed8;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 4px;
      margin: 0 0 12px 0;
    }
    .item { margin-bottom: 14px; }
    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 12px;
      flex-wrap: wrap;
    }
    .meta {
      color: #475569;
      font-size: 13px;
    }
    p { margin: 4px 0 6px 0; color: #334155; }
    ul { margin: 4px 0 0 18px; padding: 0; color: #334155; }
    li { margin-bottom: 3px; }
    .note {
      margin-top: 28px;
      padding-top: 12px;
      border-top: 1px dashed #cbd5e1;
      font-size: 12px;
      color: #64748b;
    }
  </style>
</head>
<body>
  <header>
    <h1>${PROFILE.name}</h1>
    <p class="subtitle">${PROFILE.role} · ${EDUCATION_RECORD.degree}</p>
    <div class="contact-line">
      ${PROFILE.location} &nbsp;|&nbsp; ${PROFILE.placeholders.email} &nbsp;|&nbsp; ${PROFILE.placeholders.phone} &nbsp;|&nbsp; ${PROFILE.placeholders.github}
    </div>
  </header>

  <section>
    <h2>Career Summary</h2>
    <p>
      Computer Science and Engineering undergraduate (Class of ${PROFILE.graduationYear}, CGPA ${PROFILE.cgpa}) at ${PROFILE.university}, based in ${PROFILE.location}. Strong foundation in core programming with C and Python, responsive frontend development with HTML, CSS, and JavaScript, and relational database design using MySQL.
    </p>
  </section>

  <section>
    <h2>Education</h2>
    <div class="item">
      <div class="item-header">
        <strong>${EDUCATION_RECORD.institution}</strong>
        <span class="meta">Graduation Year: ${EDUCATION_RECORD.graduationYear}</span>
      </div>
      <div class="item-header">
        <span>${EDUCATION_RECORD.degree}</span>
        <span class="meta">CGPA: ${EDUCATION_RECORD.cgpa} / ${PROFILE.cgpaScale}</span>
      </div>
    </div>
  </section>

  <section>
    <h2>Technical Skills</h2>
    <p><strong>Core Technologies:</strong> ${skillNames}</p>
    <p><strong>Coursework Focus:</strong> ${EDUCATION_RECORD.coursework.join(', ')}</p>
  </section>

  <section>
    <h2>Projects</h2>
    ${projectBlocks}
  </section>

  <p class="note">
    Note: Replace placeholder email, phone, and profile links with your active contact details before submitting applications.
  </p>
</body>
</html>`;
}

export function buildResumePlainText(): string {
  const lines: string[] = [
    `${PROFILE.name}`,
    `${PROFILE.role} | ${PROFILE.location}`,
    `Email: ${PROFILE.placeholders.email} | Phone: ${PROFILE.placeholders.phone}`,
    `GitHub: ${PROFILE.placeholders.github} | LinkedIn: ${PROFILE.placeholders.linkedin}`,
    '',
    'EDUCATION',
    `${EDUCATION_RECORD.degree}`,
    `${EDUCATION_RECORD.institution} — Graduation Year: ${EDUCATION_RECORD.graduationYear} | CGPA: ${EDUCATION_RECORD.cgpa}/${PROFILE.cgpaScale}`,
    '',
    'TECHNICAL SKILLS',
    SKILLS.map((s) => `- ${s.name} (${s.category}): ${s.summary}`).join('\n'),
    '',
    'PROJECTS',
    ...PROJECTS.flatMap((p) => [
      `${p.title} [${p.stack.join(', ')}]`,
      `${p.summary}`,
      ...p.highlights.map((h) => `  * ${h}`),
      '',
    ]),
    'Note: Update placeholder contact details before sharing.',
  ];
  return lines.join('\n');
}

export function triggerFileDownload(filename: string, content: string | Uint8Array, mimeType: string) {
  const blobPart: BlobPart =
    typeof content === 'string' ? content : new Uint8Array(content);
  const blob = new Blob([blobPart], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadResumePdf() {
  const pdfBytes = buildResumePdfBytes();
  triggerFileDownload('Shivananda_B_Resume.pdf', pdfBytes, 'application/pdf');
}
