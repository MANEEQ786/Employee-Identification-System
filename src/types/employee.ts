export interface EmployeeData {
  fullName: string;
  jobTitle: string;
  employeeId: string;
  phone: string;
  address: string;
  photo: string | null;
  companyLogo: string | null;
  companyName: string;
  themeColor: string;
}

export const defaultEmployee: EmployeeData = {
  fullName: "John Doe",
  jobTitle: "Software Engineer",
  employeeId: "EMP-001",
  phone: "051-6108226",
  address: "4th Floor, GB Tower, Gulberg Greens, Executive Block",
  photo: null,
  companyLogo: null,
  companyName: "VisionTact",
  themeColor: "#3F3CB5",
};
