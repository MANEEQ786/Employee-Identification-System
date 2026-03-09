import { Link } from "react-router-dom";
import {
  employees,
  COMPANY,
  getInitials,
  getAvatarGradient,
} from "@/data/employees";
import CustomCursor from "@/components/CustomCursor";
import { Users, ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-mesh relative overflow-hidden">
      <CustomCursor />

      {/* Ambient floating orbs */}
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      <div className="ambient-orb ambient-orb-3" />

      {/* Header */}
      <header className="relative z-10 pt-10 sm:pt-16 pb-8 sm:pb-12 text-center px-4">
        <div className="inline-flex items-center justify-center mb-6 header-entrance">
          <img
            src={COMPANY.logo}
            alt={COMPANY.name}
            className="h-10 sm:h-14 object-contain"
          />
        </div>
        <h1
          className="text-3xl sm:text-5xl lg:text-6xl font-black text-gray-900 mb-3 tracking-tight header-entrance"
          style={{ animationDelay: "0.1s" }}
        >
          Team Directory
        </h1>
        <p
          className="text-base sm:text-lg text-gray-500 font-medium max-w-md mx-auto header-entrance"
          style={{ animationDelay: "0.2s" }}
        >
          Meet the talented people behind {COMPANY.name}
        </p>
        <div
          className="flex items-center justify-center gap-2 mt-4 header-entrance"
          style={{ animationDelay: "0.3s" }}
        >
          <Users className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-400 font-medium">
            {employees.length} Team Members
          </span>
        </div>
      </header>

      {/* Grid */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {employees.map((emp, index) => (
            <Link
              key={emp.empId}
              to={`/employee/${emp.empId}`}
              className="employee-mini-card group block"
              style={{ animationDelay: `${index * 0.06}s` }}
            >
              <div className="relative bg-white rounded-2xl p-6 shadow-sm transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 overflow-hidden" style={{ border: '1.5px solid #1a00b2' }}>
                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${COMPANY.primaryColor}08 0%, transparent 70%)`,
                  }}
                />

                {/* Top accent */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(90deg, ${COMPANY.primaryColor}, ${COMPANY.accentColor})`,
                  }}
                />

                {/* Avatar */}
                <div className="relative flex justify-center mb-5">
                  <div className="relative">
                    <div
                      className="w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:rounded-xl select-none"
                      style={{ background: getAvatarGradient(index) }}
                    >
                      <span className="text-white text-2xl font-bold tracking-wide drop-shadow">
                        {getInitials(emp.name)}
                      </span>
                    </div>
                    {/* Status dot */}
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-white shadow-sm" />
                  </div>
                </div>

                {/* Info */}
                <div className="relative text-center">
                  <h3 className="text-lg font-bold text-gray-900 mb-0.5 group-hover:text-gray-800 transition-colors">
                    {emp.name}
                  </h3>
                  <p
                    className="text-sm font-semibold mb-3"
                    style={{ color: COMPANY.primaryColor }}
                  >
                    {emp.designation}
                  </p>
                  <div className="flex items-center justify-center gap-2">
                    <span className="inline-block px-2.5 py-1 bg-gray-50 rounded-lg text-[11px] font-mono text-gray-500 group-hover:bg-gray-100 transition-colors">
                      {emp.empId}
                    </span>
                  </div>
                </div>

                {/* View arrow */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                  <ArrowRight
                    className="w-4 h-4"
                    style={{ color: COMPANY.primaryColor }}
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-8 border-t border-gray-100/50">
        <div className="flex items-center justify-center gap-3 mb-2">
          <img
            src={COMPANY.logo}
            alt={COMPANY.name}
            className="h-5 object-contain opacity-40"
          />
        </div>
        <p className="text-xs text-gray-400 font-medium">
          {COMPANY.address}
        </p>
        <p className="text-[10px] text-gray-300 mt-1">
          &copy; {new Date().getFullYear()} {COMPANY.name} Pvt. Ltd. All rights
          reserved.
        </p>
      </footer>
    </div>
  );
};

export default Index;
