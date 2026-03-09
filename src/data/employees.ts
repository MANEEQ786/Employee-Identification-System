export interface Employee {
  name: string;
  designation: string;
  email: string;
  contact: string;
  cnic: string;
  joiningDate: string;
  empId: string;
}

export const COMPANY = {
  name: "VisionTact",
  logo: "/visiontact-logo.png",
  address: "4th Floor, GB Tower, Gulberg Greens, Executive Block, Islamabad",
  phone: "+92 51 6108226",
  website: "visiontact.com",
  primaryColor: "#1a00b2",
  accentColor: "#1a00b2",
} as const;

// SECURITY NOTE: Employee data should be loaded from a secure backend API
// For demo/development purposes only - DO NOT use in production with real data
export const employees: Employee[] = [
  {
    name: "Qadeer Ahmad",
    designation: "AI Engineer",
    email: "qadeer.ahmad@visiontact.com",
    contact: "+92 3XX XXXXXXX",
    cnic: "XXXXX-XXXXXXX-X",
    joiningDate: "29 Dec 2025",
    empId: "VTPK-EC-001",
  },
  {
    name: "Muhammad Aneeq",
    designation: "AI Engineer",
    email: "muhammad.aneeq@visiontact.com",
    contact: "+92 3XX XXXXXXX",
    cnic: "XXXXX-XXXXXXX-X",
    joiningDate: "5 Jan 2026",
    empId: "VTPK-EC-002",
  },
  {
    name: "Eisha Arif",
    designation: "HR & Admin Manager",
    email: "eisha.arif@visiontact.com",
    contact: "+92 3XX XXXXXXX",
    cnic: "XXXXX-XXXXXXX-X",
    joiningDate: "7 Jan 2026",
    empId: "VTPK-EC-003",
  },
  {
    name: "Abdul Hannan Baig",
    designation: "AI Engineer",
    email: "hannan.baig@visiontact.com",
    contact: "+92 3XX XXXXXXX",
    cnic: "XXXXX-XXXXXXX-X",
    joiningDate: "2 Feb 2026",
    empId: "VTPK-EC-004",
  },
  {
    name: "Mahir Ahmed",
    designation: "Frontend Developer",
    email: "mahir.ahmed@visiontact.com",
    contact: "+92 3XX XXXXXXX",
    cnic: "XXXXX-XXXXXXX-X",
    joiningDate: "2 Feb 2026",
    empId: "VTPK-EC-005",
  },
  {
    name: "Mubashar Ali",
    designation: "AI Engineer",
    email: "mubashar.ali@visiontact.com",
    contact: "+92 3XX XXXXXXX",
    cnic: "XXXXX-XXXXXXX-X",
    joiningDate: "2 Feb 2026",
    empId: "VTPK-EC-006",
  },
  {
    name: "Bilal Aftab",
    designation: "Software Quality Assurance Engineer",
    email: "bilal.aftab@visiontact.com",
    contact: "+92 3XX XXXXXXX",
    cnic: "XXXXX-XXXXXXX-X",
    joiningDate: "11 Feb 2026",
    empId: "VTPK-EC-007",
  },
  {
    name: "Adnan Ahmed",
    designation: "Product Manager",
    email: "adnan.ahmed@visiontact.com",
    contact: "+92 3XX XXXXXXX",
    cnic: "XXXXX-XXXXXXX-X",
    joiningDate: "1 Apr 2026",
    empId: "VTPK-EC-008",
  },
  {
    name: "Mahnoor Amjad",
    designation: "Product Research Associate",
    email: "mahnoor.amjad@visiontact.com",
    contact: "+92 3XX XXXXXXX",
    cnic: "XXXXX-XXXXXXX-X",
    joiningDate: "1 Apr 2026",
    empId: "VTPK-EC-009",
  },
  {
    name: "Manahil Ahmed",
    designation: "UI/UX Designer",
    email: "manahil.ahmed@visiontact.com",
    contact: "+92 3XX XXXXXXX",
    cnic: "XXXXX-XXXXXXX-X",
    joiningDate: "1 Apr 2026",
    empId: "VTPK-EC-010",
  },
  {
    name: "Zulaikha Naseer",
    designation: "Junior Graphic Designer",
    email: "zulaikha.naseer@visiontact.com",
    contact: "+92 3XX XXXXXXX",
    cnic: "XXXXX-XXXXXXX-X",
    joiningDate: "2 Mar 2026",
    empId: "VTPK-EC-011",
  },
  {
    name: "Hassan Tariq",
    designation: "Digital Marketing Specialist",
    email: "hassan.tariq@visiontact.com",
    contact: "+92 3XX XXXXXXX",
    cnic: "XXXXX-XXXXXXX-X",
    joiningDate: "2 Mar 2026",
    empId: "VTPK-EC-012",
  },
  {
    name: "Shah Fahad",
    designation: "Graphic Designer",
    email: "shah.fahad@visiontact.com",
    contact: "+92 3XX XXXXXXX",
    cnic: "XXXXX-XXXXXXX-X",
    joiningDate: "3 Mar 2026",
    empId: "VTPK-EC-013",
  },
  {
    name: "Amna Khan Yousafzai",
    designation: "Lead Project Strategist",
    email: "amna@visiontact.com",
    contact: "+92 3XX XXXXXXX",
    cnic: "XXXXX-XXXXXXX-X",
    joiningDate: "2 Mar 2026",
    empId: "VTPK-EC-014",
  },
];

export function getEmployeeById(empId: string): Employee | undefined {
  return employees.find(
    (e) => e.empId.toLowerCase() === empId.toLowerCase()
  );
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

const AVATAR_GRADIENTS = [
  "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
  "linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)",
  "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)",
  "linear-gradient(135deg, #f5576c 0%, #ff8a56 100%)",
  "linear-gradient(135deg, #5ee7df 0%, #b490ca 100%)",
  "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)",
  "linear-gradient(135deg, #c471f5 0%, #fa71cd 100%)",
  "linear-gradient(135deg, #48c6ef 0%, #6f86d6 100%)",
  "linear-gradient(135deg, #fddb92 0%, #d1fdff 100%)",
];

export function getAvatarGradient(index: number): string {
  return AVATAR_GRADIENTS[index % AVATAR_GRADIENTS.length];
}
