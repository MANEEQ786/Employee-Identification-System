import { EmployeeData } from "@/types/employee";
import { User } from "lucide-react";

interface CardFrontProps {
  data: EmployeeData;
}

const CardFront = ({ data }: CardFrontProps) => {
  return (
    <div
      className="w-[54mm] h-[85.6mm] bg-white rounded-lg overflow-hidden flex flex-col relative border border-border"
      style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}
    >
      {/* Red top/bottom accent lines */}
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ backgroundColor: "#E53935" }} />
      <div className="absolute bottom-0 left-0 right-0 h-[2px]" style={{ backgroundColor: "#E53935" }} />

      {/* Company Logo Area */}
      <div className="flex items-center justify-center pt-3 pb-2 px-4">
        {data.companyLogo ? (
          <img src={data.companyLogo} alt="Company Logo" className="h-6 object-contain" />
        ) : (
          <div className="flex items-center gap-1.5">
            <div
              className="w-5 h-5 rounded flex items-center justify-center text-white font-bold text-xs"
              style={{ backgroundColor: data.themeColor }}
            >
              V
            </div>
            <span className="text-sm font-bold" style={{ color: data.themeColor }}>
              {data.companyName}
            </span>
          </div>
        )}
      </div>

      {/* Photo Area */}
      <div className="flex-1 flex items-center justify-center px-4 pb-2">
        <div
          className="w-full aspect-[3/4] rounded-lg overflow-hidden flex items-center justify-center max-h-[52mm]"
          style={{ backgroundColor: data.themeColor }}
        >
          {data.photo ? (
            <img
              src={data.photo}
              alt={data.fullName}
              className="w-full h-full object-cover"
            />
          ) : (
            <User className="w-16 h-16 text-white/60" />
          )}
        </div>
      </div>

      {/* Name Bar */}
      <div
        className="px-4 py-2.5"
        style={{ backgroundColor: data.themeColor }}
      >
        <h2 className="text-white font-bold text-sm leading-tight truncate">
          {data.fullName || "Employee Name"}
        </h2>
        <p className="text-white/80 text-[9px] mt-0.5 truncate uppercase tracking-wider">
          {data.jobTitle || "Job Title"}
          {data.employeeId && ` | ${data.employeeId}`}
        </p>
      </div>
    </div>
  );
};

export default CardFront;
