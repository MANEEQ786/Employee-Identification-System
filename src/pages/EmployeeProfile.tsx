import { useParams, Link } from "react-router-dom";
import { getEmployeeById, COMPANY } from "@/data/employees";
import EmployeeCard3D from "@/components/EmployeeCard3D";
import CustomCursor from "@/components/CustomCursor";
import { ArrowLeft } from "lucide-react";

const EmployeeProfile = () => {
  const { empId } = useParams<{ empId: string }>();
  const employee = empId ? getEmployeeById(empId) : undefined;

  if (!employee) {
    return (
      <div className="min-h-screen bg-gradient-mesh flex items-center justify-center px-4">
        <CustomCursor />
        <div className="text-center">
          <div
            className="text-8xl font-black mb-4 bg-clip-text text-transparent"
            style={{
              backgroundImage: `linear-gradient(135deg, ${COMPANY.primaryColor}, ${COMPANY.accentColor})`,
            }}
          >
            404
          </div>
          <p className="text-xl text-gray-500 mb-8 font-medium">
            Employee not found
          </p>
          {/* <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
            style={{ backgroundColor: COMPANY.primaryColor }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Directory
          </Link> */}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-mesh flex flex-col relative overflow-hidden">
      <CustomCursor />

      {/* Ambient floating orbs */}
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      <div className="ambient-orb ambient-orb-3" />

      {/* Back button */}
      <div className="relative z-10 px-4 sm:px-8 pt-6">
        {/* <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-gray-500 bg-white/60 backdrop-blur-sm border border-gray-200/50 hover:text-gray-900 hover:bg-white hover:shadow-md transition-all duration-300"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Directory
        </Link> */}
      </div>

      {/* Card */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-8 py-8 sm:py-12">
        <div className="w-full max-w-4xl card-entrance">
          <EmployeeCard3D employee={employee} />
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 text-center pb-6">
        <p className="text-xs text-gray-400 font-medium tracking-wide">
          {COMPANY.name} &bull; Employee Identification System
        </p>
      </div>
    </div>
  );
};

export default EmployeeProfile;
