import QRCode from 'qrcode';
import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

const employees = [
  { name: "Qadeer Ahmad", empId: "VTPK-EC-001" },
  { name: "Muhammad Aneeq", empId: "VTPK-EC-002" },
  { name: "Eisha Arif", empId: "VTPK-EC-003" },
  { name: "Abdul Hannan Baig", empId: "VTPK-EC-004" },
  { name: "Mahir Ahmed", empId: "VTPK-EC-005" },
  { name: "Mubashar Ali", empId: "VTPK-EC-006" },
  { name: "Bilal Aftab", empId: "VTPK-EC-007" },
  { name: "Adnan Ahmed", empId: "VTPK-EC-008" },
  { name: "Mahnoor Amjad", empId: "VTPK-EC-009" },
  { name: "Manahil Ahmed", empId: "VTPK-EC-010" },
  { name: "Zulaikha Naseer", empId: "VTPK-EC-011" },
  { name: "Hassan Tariq", empId: "VTPK-EC-012" },
  { name: "Shah Fahad", empId: "VTPK-EC-013" },
  { name: "Amna Khan Yousafzai", empId: "VTPK-EC-014" },
];

// Pass your Netlify URL as argument: node generate-qr-codes.mjs https://your-app.netlify.app
const SITE_URL = process.argv[2] || "https://your-app.netlify.app";
const BASE_URL = `${SITE_URL.replace(/\/$/, "")}/employee/`;
const OUTPUT_DIR = join(process.cwd(), "qr_codes");

console.log(`Generating QR codes with base URL: ${BASE_URL}\n`);

mkdirSync(OUTPUT_DIR, { recursive: true });

async function generate() {
  for (const emp of employees) {
    const url = `${BASE_URL}${emp.empId}`;
    const safeName = emp.name.replace(/\s+/g, "_");
    const filename = `${safeName}_${emp.empId}.svg`;

    const svgString = await QRCode.toString(url, {
      type: 'svg',
      errorCorrectionLevel: 'H',
      margin: 2,
      width: 300,
      color: {
        dark: '#1a00b2',
        light: '#ffffff',
      },
    });

    writeFileSync(join(OUTPUT_DIR, filename), svgString);
    console.log(`✓ ${filename}`);
  }
  console.log(`\nAll ${employees.length} QR codes saved to ./qr_codes/`);
}

generate();
