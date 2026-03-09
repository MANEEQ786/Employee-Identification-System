import { useCallback, useRef } from "react";
import {
  Employee,
  COMPANY,
  getInitials,
  getAvatarGradient,
  employees,
} from "@/data/employees";
import {
  Mail,
  Phone,
  Calendar,
  Building2,
  Shield,
  Fingerprint,
} from "lucide-react";

interface EmployeeCard3DProps {
  employee: Employee;
}

const EmployeeCard3D = ({ employee }: EmployeeCard3DProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const empIndex = employees.findIndex((e) => e.empId === employee.empId);
  const initials = getInitials(employee.name);
  const gradient = getAvatarGradient(empIndex);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      cardRef.current.style.setProperty("--rotateX", `${rotateX}deg`);
      cardRef.current.style.setProperty("--rotateY", `${rotateY}deg`);
      cardRef.current.style.setProperty(
        "--mouseX",
        `${(x / rect.width) * 100}%`
      );
      cardRef.current.style.setProperty(
        "--mouseY",
        `${(y / rect.height) * 100}%`
      );
      cardRef.current.style.setProperty("--shine-opacity", "1");
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--rotateX", "0deg");
    cardRef.current.style.setProperty("--rotateY", "0deg");
    cardRef.current.style.setProperty("--shine-opacity", "0");
  }, []);

  const infoFields = [
    { icon: Mail, label: "Email", value: employee.email },
    { icon: Phone, label: "Contact", value: employee.contact },
    { icon: Fingerprint, label: "CNIC", value: employee.cnic },
    { icon: Calendar, label: "Joining Date", value: employee.joiningDate },
    { icon: Building2, label: "Employee ID", value: employee.empId },
  ];

  return (
    <div
      className="card-3d-perspective"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={cardRef}
        className="card-3d"
        style={
          {
            "--rotateX": "0deg",
            "--rotateY": "0deg",
            "--mouseX": "50%",
            "--mouseY": "50%",
            "--shine-opacity": "0",
          } as React.CSSProperties
        }
      >
        <div className="relative bg-white rounded-3xl overflow-hidden card-glow-shadow" style={{ border: '1.5px solid #1a00b2' }}>
          {/* Holographic shine overlay */}
          <div className="card-shine" />

          {/* Top accent bar */}
          <div
            className="h-1.5 w-full"
            style={{
              background: `linear-gradient(90deg, ${COMPANY.primaryColor}, ${COMPANY.accentColor}, ${COMPANY.primaryColor})`,
              backgroundSize: "200% 100%",
              animation: "shimmer-bar 3s linear infinite",
            }}
          />

          {/* Header */}
          <div className="flex items-center justify-between px-6 sm:px-10 pt-6 pb-4">
            <img
              src={COMPANY.logo}
              alt={COMPANY.name}
              className="h-8 sm:h-10 object-contain"
            />
            <div className="flex items-center gap-2">
              <Shield
                className="w-4 h-4"
                style={{ color: COMPANY.primaryColor }}
              />
              <span
                className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase"
                style={{ color: COMPANY.primaryColor }}
              >
                Employee Identification
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="mx-6 sm:mx-10 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

          {/* Main Content */}
          <div className="flex flex-col md:flex-row gap-6 md:gap-10 px-6 sm:px-10 py-8">
            {/* Left: Photo */}
            <div className="flex flex-col items-center gap-5 md:min-w-[200px]">
              {/* Avatar */}
              <div className="avatar-ring">
                <div
                  className="w-[140px] h-[175px] sm:w-[160px] sm:h-[200px] rounded-2xl flex items-center justify-center select-none"
                  style={{ background: gradient }}
                >
                  <span className="text-white text-4xl sm:text-5xl font-bold tracking-wider drop-shadow-lg">
                    {initials}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Info */}
            <div className="flex-1 flex flex-col justify-center min-w-0">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 mb-1 tracking-tight">
                {employee.name}
              </h1>
              <p
                className="text-base sm:text-lg font-semibold mb-6 tracking-wide"
                style={{ color: COMPANY.primaryColor }}
              >
                {employee.designation}
              </p>

              <div className="space-y-3 sm:space-y-4">
                {infoFields.map((field, i) => (
                  <div
                    key={field.label}
                    className="info-field flex items-center gap-3 sm:gap-4 group"
                    style={{ animationDelay: `${0.3 + i * 0.1}s` }}
                  >
                    <div
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:shadow-md"
                      style={{
                        backgroundColor: `${COMPANY.primaryColor}0D`,
                        transition:
                          "transform 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease",
                      }}
                    >
                      <field.icon
                        className="w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-300"
                        style={{ color: COMPANY.primaryColor }}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-[0.15em] font-medium">
                        {field.label}
                      </p>
                      <p className="text-sm sm:text-[15px] font-semibold text-gray-800 truncate group-hover:text-gray-900 transition-colors">
                        {field.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 sm:px-10 py-4 bg-gray-50/80 border-t border-gray-100">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-gray-500">
                  {COMPANY.name} Pvt. Ltd.
                </p>
                <p className="text-[10px] text-gray-400">{COMPANY.address}</p>
              </div>
              <p className="text-xs text-gray-400 font-mono">{COMPANY.phone}</p>
            </div>
          </div>

          {/* Bottom accent bar */}
          <div
            className="h-1 w-full"
            style={{
              background: `linear-gradient(90deg, ${COMPANY.accentColor}, ${COMPANY.primaryColor}, ${COMPANY.accentColor})`,
              backgroundSize: "200% 100%",
              animation: "shimmer-bar 3s linear infinite reverse",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default EmployeeCard3D;
