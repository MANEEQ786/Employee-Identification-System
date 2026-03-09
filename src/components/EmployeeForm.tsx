import { EmployeeData } from "@/types/employee";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload, ImageIcon } from "lucide-react";
import { useCallback } from "react";

interface EmployeeFormProps {
  data: EmployeeData;
  onChange: (data: EmployeeData) => void;
}

const EmployeeForm = ({ data, onChange }: EmployeeFormProps) => {
  const update = (field: keyof EmployeeData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const handleFileUpload = useCallback(
    (field: "photo" | "companyLogo") => (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => update(field, reader.result as string);
      reader.readAsDataURL(file);
    },
    [data]
  );

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-1">Employee Information</h2>
        <p className="text-sm text-muted-foreground">Fill in the details to generate the ID card</p>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="fullName">Full Name</Label>
          <Input
            id="fullName"
            value={data.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            placeholder="Enter full name"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="jobTitle">Job Title</Label>
            <Input
              id="jobTitle"
              value={data.jobTitle}
              onChange={(e) => update("jobTitle", e.target.value)}
              placeholder="e.g. Designer"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="employeeId">Employee ID</Label>
            <Input
              id="employeeId"
              value={data.employeeId}
              onChange={(e) => update("employeeId", e.target.value)}
              placeholder="e.g. EMP-001"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            value={data.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="Enter phone number"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="address">Address</Label>
          <Textarea
            id="address"
            value={data.address}
            onChange={(e) => update("address", e.target.value)}
            placeholder="Enter office address"
            className="min-h-[60px] resize-none"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="companyName">Company Name</Label>
          <Input
            id="companyName"
            value={data.companyName}
            onChange={(e) => update("companyName", e.target.value)}
            placeholder="Enter company name"
          />
        </div>

        {/* Photo Upload */}
        <div className="space-y-1.5">
          <Label>Employee Photo</Label>
          <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-input rounded-lg cursor-pointer hover:border-primary/50 hover:bg-accent/50 transition-colors">
            {data.photo ? (
              <div className="flex items-center gap-3">
                <img src={data.photo} alt="Preview" className="w-12 h-12 rounded-md object-cover" />
                <span className="text-xs text-muted-foreground">Click to change</span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-1">
                <Upload className="w-5 h-5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Upload photo</span>
              </div>
            )}
            <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload("photo")} />
          </label>
        </div>

        {/* Logo Upload */}
        <div className="space-y-1.5">
          <Label>Company Logo (optional)</Label>
          <label className="flex flex-col items-center justify-center w-full h-16 border-2 border-dashed border-input rounded-lg cursor-pointer hover:border-primary/50 hover:bg-accent/50 transition-colors">
            {data.companyLogo ? (
              <div className="flex items-center gap-3">
                <img src={data.companyLogo} alt="Logo" className="h-8 object-contain" />
                <span className="text-xs text-muted-foreground">Click to change</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Upload logo</span>
              </div>
            )}
            <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload("companyLogo")} />
          </label>
        </div>

        {/* Theme Color */}
        <div className="space-y-1.5">
          <Label htmlFor="themeColor">Theme Color</Label>
          <div className="flex items-center gap-3">
            <input
              type="color"
              id="themeColor"
              value={data.themeColor}
              onChange={(e) => update("themeColor", e.target.value)}
              className="w-10 h-10 rounded-md border border-input cursor-pointer"
            />
            <Input
              value={data.themeColor}
              onChange={(e) => update("themeColor", e.target.value)}
              className="flex-1 font-mono text-sm"
              placeholder="#3F3CB5"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeForm;
