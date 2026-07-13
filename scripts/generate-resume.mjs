import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  BorderStyle,
  TabStopType,
  TabStopPosition,
  LevelFormat,
  WidthType,
  Table,
  TableRow,
  TableCell,
  ExternalHyperlink,
} from "docx";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const contact = JSON.parse(
  fs.readFileSync(path.join(__dirname, "..", "src", "data", "contact.json"), "utf8")
);
const rootOutput = path.join(__dirname, "..", "Brandon_Fong_Resume.doc");
const publicOutput = path.join(__dirname, "..", "public", "Brandon_Fong_Resume.doc");

const FONT = "Calibri";
const COLOR_NAVY = "1F3864";
const COLOR_TEXT = "2D2D2D";
const COLOR_MUTED = "666666";
const COLOR_LIGHT = "888888";
const COLOR_SKY = "0EA5E9";
const COLOR_SKY_LIGHT = "E0F2FE";
const COLOR_SKY_MID = "38BDF8";

function hyperlink(text, url) {
  return new ExternalHyperlink({
    link: url,
    children: [
      new TextRun({
        text,
        size: 18,
        font: FONT,
        color: COLOR_SKY,
        underline: { type: "single", color: COLOR_SKY_MID },
      }),
    ],
  });
}

function heading(text) {
  return new Paragraph({
    spacing: { before: 280, after: 100 },
    border: {
      bottom: {
        color: COLOR_NAVY,
        space: 4,
        style: BorderStyle.SINGLE,
        size: 8,
      },
    },
    children: [
      new TextRun({
        text: text.toUpperCase(),
        bold: true,
        size: 22,
        font: FONT,
        color: COLOR_NAVY,
        characterSpacing: 40,
      }),
    ],
  });
}

function roleHeader(title, dates) {
  return new Paragraph({
    spacing: { before: 180, after: 40 },
    tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
    children: [
      new TextRun({
        text: title,
        bold: true,
        size: 22,
        font: FONT,
        color: COLOR_TEXT,
      }),
      new TextRun({ text: "\t", size: 22 }),
      new TextRun({
        text: dates,
        size: 20,
        font: FONT,
        color: COLOR_MUTED,
        italics: true,
      }),
    ],
  });
}

function organizationLine(text) {
  return new Paragraph({
    spacing: { after: 60 },
    children: [
      new TextRun({
        text,
        size: 20,
        font: FONT,
        color: COLOR_MUTED,
        italics: true,
      }),
    ],
  });
}

function bullet(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 50, line: 276 },
    children: [
      new TextRun({
        text,
        size: 20,
        font: FONT,
        color: COLOR_TEXT,
      }),
    ],
  });
}

function body(text) {
  return new Paragraph({
    spacing: { after: 80, line: 276 },
    alignment: AlignmentType.LEFT,
    children: [
      new TextRun({
        text,
        size: 20,
        font: FONT,
        color: COLOR_TEXT,
      }),
    ],
  });
}

const COLOR_SKY_TRACK = "E0F2FE";
const COLOR_SKY_CARD_BG = "F0F9FF";
const COLOR_SKY_CARD_BORDER = "BAE6FD";
const COLOR_SKY_FILL = "38BDF8";

function noBorder() {
  return {
    top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  };
}

function pillBorder(color = COLOR_SKY_CARD_BORDER) {
  return {
    top: { style: BorderStyle.SINGLE, size: 6, color },
    bottom: { style: BorderStyle.SINGLE, size: 6, color },
    left: { style: BorderStyle.SINGLE, size: 6, color },
    right: { style: BorderStyle.SINGLE, size: 6, color },
  };
}

function spacerParagraph(size = 6) {
  return new Paragraph({
    spacing: { before: 0, after: 0 },
    children: [new TextRun({ text: " ", size })],
  });
}

function skillProgressBar(name, level) {
  const fillWidth = Math.min(Math.max(level, 6), 94);
  const remainWidth = 100 - fillWidth;
  const cardBorders = pillBorder();
  const trackBorders = pillBorder(COLOR_SKY_MID);

  const progressTrack = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: trackBorders,
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: fillWidth, type: WidthType.PERCENTAGE },
            shading: { fill: COLOR_SKY_FILL },
            borders: noBorder(),
            margins: { top: 55, bottom: 55, left: 0, right: 0 },
            children: [spacerParagraph()],
          }),
          new TableCell({
            width: { size: remainWidth, type: WidthType.PERCENTAGE },
            shading: { fill: COLOR_SKY_TRACK },
            borders: noBorder(),
            margins: { top: 55, bottom: 55, left: 0, right: 0 },
            children: [spacerParagraph()],
          }),
        ],
      }),
    ],
  });

  return [
    new Paragraph({ spacing: { before: 140, after: 0 }, children: [] }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: {
        top: cardBorders.top,
        bottom: cardBorders.bottom,
        left: cardBorders.left,
        right: cardBorders.right,
        insideHorizontal: noBorder().top,
        insideVertical: noBorder().top,
      },
      rows: [
        new TableRow({
          children: [
            new TableCell({
              width: { size: 72, type: WidthType.PERCENTAGE },
              shading: { fill: COLOR_SKY_CARD_BG },
              borders: noBorder(),
              margins: { top: 100, bottom: 60, left: 140, right: 60 },
              children: [
                new Paragraph({
                  spacing: { before: 0, after: 0 },
                  children: [
                    new TextRun({
                      text: name,
                      bold: true,
                      size: 20,
                      font: FONT,
                      color: COLOR_TEXT,
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              width: { size: 28, type: WidthType.PERCENTAGE },
              shading: { fill: COLOR_SKY_TRACK },
              borders: trackBorders,
              margins: { top: 70, bottom: 70, left: 120, right: 120 },
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  spacing: { before: 0, after: 0 },
                  children: [
                    new TextRun({
                      text: `${level}%`,
                      size: 17,
                      font: FONT,
                      color: COLOR_SKY,
                      bold: true,
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        new TableRow({
          children: [
            new TableCell({
              columnSpan: 2,
              shading: { fill: COLOR_SKY_CARD_BG },
              borders: noBorder(),
              margins: { top: 0, bottom: 120, left: 140, right: 140 },
              children: [progressTrack],
            }),
          ],
        }),
      ],
    }),
  ];
}

const RESUME_SKILLS = [
  { name: "MERN Stack", level: 90 },
  { name: "Next.js", level: 88 },
  { name: "TypeScript", level: 85 },
  { name: "React", level: 88 },
  { name: "Node.js", level: 86 },
  { name: "REST APIs", level: 87 },
  { name: "Sass", level: 82 },
  { name: "Tailwind CSS", level: 84 },
  { name: "MongoDB", level: 86 },
  { name: "MySQL", level: 84 },
  { name: "AI Integration", level: 80 },
  { name: "LLM APIs", level: 78 },
  { name: "Prompt Engineering", level: 82 },
  { name: "Machine Learning", level: 75 },
];

function contactHeader() {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
      bottom: {
        style: BorderStyle.SINGLE,
        size: 6,
        color: COLOR_NAVY,
      },
      left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
      right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
      insideHorizontal: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
      insideVertical: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: {
              top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
              bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
              left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
              right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
            },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 60 },
                children: [
                  new TextRun({
                    text: "Brandon Fong",
                    bold: true,
                    size: 36,
                    font: FONT,
                    color: COLOR_NAVY,
                  }),
                ],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 60 },
                children: [
                  new TextRun({
                    text: "Senior Software Engineer",
                    size: 24,
                    font: FONT,
                    color: COLOR_TEXT,
                  }),
                ],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 40 },
                children: [
                  new TextRun({
                    text: "Philadelphia, PA",
                    size: 18,
                    font: FONT,
                    color: COLOR_LIGHT,
                  }),
                  new TextRun({
                    text: "  ·  ",
                    size: 18,
                    font: FONT,
                    color: COLOR_LIGHT,
                  }),
                  new TextRun({
                    text: contact.phoneDisplay,
                    size: 18,
                    font: FONT,
                    color: COLOR_LIGHT,
                  }),
                ],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 120 },
                children: [
                  hyperlink(
                    "linkedin.com/in/bmfong",
                    "https://linkedin.com/in/bmfong"
                  ),
                  new TextRun({
                    text: "  ·  ",
                    size: 18,
                    font: FONT,
                    color: COLOR_LIGHT,
                  }),
                  hyperlink(
                    "github.com/Brandonfonglove",
                    "https://github.com/Brandonfonglove"
                  ),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

const doc = new Document({
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [
          {
            level: 0,
            format: LevelFormat.BULLET,
            text: "•",
            alignment: AlignmentType.LEFT,
            style: {
              paragraph: {
                indent: { left: 360, hanging: 360 },
              },
            },
          },
        ],
      },
    ],
  },
  sections: [
    {
      properties: {
        page: {
          margin: { top: 900, right: 900, bottom: 900, left: 900 },
        },
      },
      children: [
        contactHeader(),

        heading("Summary"),
        body(
          "UC Berkeley Computer Science graduate with 9+ years of experience building scalable software for fleet operations and fintech. Currently a Senior Software Engineer at Samsara on the Connected Equipment team, delivering integrations and solutions for customers with complex physical operations. Passionate about mentoring college students and equipping the next generation of engineers."
        ),

        heading("Experience"),

        roleHeader("Senior Software Engineer I", "Feb 2025 – Present"),
        organizationLine("Samsara  |  San Francisco, CA"),
        bullet(
          "Build solutions on the Connected Equipment team for customers with complex physical operations."
        ),
        bullet(
          "Contribute to product development for fleet operations, telematics, and IoT-connected equipment at scale."
        ),

        roleHeader("Software Engineer II", "Feb 2024 – Feb 2025"),
        organizationLine("Samsara  |  San Francisco, CA"),
        bullet(
          "Advanced product integrations and platform capabilities supporting Samsara's fleet operations platform."
        ),
        bullet(
          "Collaborated cross-functionally to deliver features for customers managing large-scale physical operations."
        ),

        roleHeader("Software Engineer I", "May 2021 – Feb 2024"),
        organizationLine("Samsara — Product Integrations Team  |  San Francisco, CA"),
        bullet(
          "Implemented end-to-end three new third-party integrations (CAT AEMP 2.0, Hino, and Drov) in the Samsara apps marketplace."
        ),
        bullet(
          "Extended feature sets for existing integrations (GM, Carrier, and ThermoKing) to drive additional customer value."
        ),
        bullet(
          "Oversaw company-wide Amazon Aurora database upgrade for databases in the team's ownership area with minimal customer impact and downtime."
        ),

        roleHeader("Software Engineer", "Jun 2020 – May 2021"),
        organizationLine("WePay (JPMorgan Chase)"),
        bullet(
          "Designed and implemented a Python REST API to handle internal corrections to tax reporting data used on 1099-K reports for WePay merchants, including creating schemas for MySQL and migrated BigQuery tables."
        ),
        bullet(
          "Enabled Kafka messaging within existing internal Java microservices to support a future internal audit logging service for critical merchant verification steps."
        ),
        bullet(
          "Improved alerting and monitoring of vendor checks using ElastAlert with Elasticsearch and Kibana, creating relevant alerts and a real-time dashboard monitoring ~50,000 vendor checks per month."
        ),
        bullet(
          "Responded to production issues as on-call engineer: identified root causes and executed code fixes and data remediation."
        ),
        bullet(
          "Worked with product to deploy hotfixes prior to firm tax deadlines, ensuring accurate and timely reporting."
        ),
        bullet(
          "Integrated a new verification vendor via a new internal Java microservice to support business verification for Canadian merchants."
        ),

        roleHeader("CS 61A Undergraduate Student Instructor", "Aug 2018 – May 2020"),
        organizationLine("University of California, Berkeley  |  Berkeley, CA"),
        bullet(
          "Taught Python and fundamental programming concepts to students with varied prior experience."
        ),
        bullet(
          "Advised students on academic and career questions during discussion sections and office hours."
        ),
        bullet(
          "Rated 4.55/5.0 in student teaching evaluations, above departmental average."
        ),

        roleHeader("CS 61B Undergraduate Student Instructor", "Jan 2019 – Aug 2019"),
        organizationLine("University of California, Berkeley  |  Berkeley, CA"),
        bullet(
          "Taught Java, software engineering principles, sorting/search algorithms, OOP, and common data structures."
        ),
        bullet(
          "Managed course Q&A via Piazza and conducted design reviews for student projects."
        ),
        bullet(
          "Rated 4.58/5.0 in student teaching evaluations, above departmental average."
        ),

        roleHeader("CS 61BL Tutor", "May 2018 – Aug 2018"),
        organizationLine("University of California, Berkeley  |  Berkeley, CA"),
        bullet("Co-led four three-hour labs weekly and mentored academic interns."),
        bullet(
          "Participated in weekly staff meetings covering course policies, logistics, and assignment reviews."
        ),

        roleHeader("Event Planning Assistant Supervisor", "Nov 2016 – May 2019"),
        organizationLine("University of California, Berkeley  |  Berkeley, CA"),
        bullet("Confirmed 100+ events per semester for student groups."),
        bullet(
          "Updated training manuals and reference documents to comply with campus guidelines."
        ),
        bullet(
          "Streamlined inbox management and internal procedures to improve event turnaround time."
        ),

        heading("Education"),

        roleHeader("Bachelor of Arts, Computer Science", "2016 – 2020"),
        organizationLine("University of California, Berkeley  |  Berkeley, CA"),
        bullet("Bachelor of Arts in Computer Science and Data Science (May 2020)"),

        roleHeader("High School Diploma", "2013 – 2016"),
        organizationLine("Kent School"),

        heading("Technical Skills"),
        ...RESUME_SKILLS.flatMap((skill) =>
          skillProgressBar(skill.name, skill.level)
        ),
      ],
    },
  ],
});

const buffer = await Packer.toBuffer(doc);
fs.writeFileSync(rootOutput, buffer);
fs.writeFileSync(publicOutput, buffer);
console.log(`Resume saved to: ${rootOutput}`);
console.log(`Resume saved to: ${publicOutput}`);
