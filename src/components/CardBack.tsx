import { EmployeeData } from "@/types/employee";
import { Phone, MapPin } from "lucide-react";

interface CardBackProps {
  data: EmployeeData;
}

const CardBack = ({ data }: CardBackProps) => {
  return (
    <div
      className="w-[54mm] h-[85.6mm] bg-white rounded-lg overflow-hidden flex flex-col relative border border-border"
      style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}
    >
      {/* Red accent lines */}
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ backgroundColor: "#E53935" }} />
      <div className="absolute bottom-0 left-0 right-0 h-[2px]" style={{ backgroundColor: "#E53935" }} />

      {/* Circular Logo */}
      <div className="flex justify-center pt-5 pb-3">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold"
          style={{ backgroundColor: data.themeColor }}
        >
          {data.companyLogo ? (
            <img src={data.companyLogo} alt="Logo" className="w-12 h-12 object-contain" />
          ) : (
            "V"
          )}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="px-5 pb-2">
        <p className="text-[8px] font-bold uppercase tracking-wider text-foreground mb-1">
          Disclaimer:
        </p>
        <p className="text-[7.5px] text-muted-foreground leading-relaxed">
          This card is the property of {data.companyName}. If found,{" "}
          <span style={{ color: data.themeColor }} className="underline">
            please return it to the {data.companyName} office.
          </span>
        </p>
      </div>

      {/* Watermark */}
      <div className="flex justify-center py-2">
        <span
          className="text-2xl font-light italic opacity-15 select-none"
          style={{ color: data.themeColor }}
        >
          {data.companyName}
        </span>
      </div>

      {/* Divider */}
      <div className="mx-5 border-t border-border" />

      {/* Contact Info */}
      <div className="px-5 pt-2 pb-3 space-y-2 mt-auto">
        <div className="flex items-start gap-2">
          <div
            className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ backgroundColor: data.themeColor }}
          >
            <Phone className="w-2.5 h-2.5 text-white" />
          </div>
          <div>
            <p className="text-[8px] font-bold uppercase">Phone:</p>
            <p className="text-[8px] text-muted-foreground">{data.phone || "N/A"}</p>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <div
            className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ backgroundColor: data.themeColor }}
          >
            <MapPin className="w-2.5 h-2.5 text-white" />
          </div>
          <div>
            <p className="text-[8px] font-bold uppercase">Address:</p>
            <p className="text-[8px] text-muted-foreground leading-relaxed">
              {data.address || "N/A"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardBack;
