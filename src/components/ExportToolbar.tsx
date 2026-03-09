import { Button } from "@/components/ui/button";
import { Download, FileText, Printer } from "lucide-react";
import { toPng } from "html-to-image";
import jsPDF from "jspdf";
import { toast } from "sonner";

interface ExportToolbarProps {
  frontRef: React.RefObject<HTMLDivElement>;
  backRef: React.RefObject<HTMLDivElement>;
  employeeName: string;
}

const ExportToolbar = ({ frontRef, backRef, employeeName }: ExportToolbarProps) => {
  const safeName = employeeName.replace(/\s+/g, "_") || "card";

  const exportPNG = async () => {
    try {
      if (frontRef.current) {
        const url = await toPng(frontRef.current, { pixelRatio: 3 });
        downloadFile(url, `${safeName}_front.png`);
      }
      if (backRef.current) {
        const url = await toPng(backRef.current, { pixelRatio: 3 });
        downloadFile(url, `${safeName}_back.png`);
      }
      toast.success("PNG files downloaded!");
    } catch {
      toast.error("Failed to export PNG");
    }
  };

  const exportPDF = async () => {
    try {
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: [54, 85.6] });

      if (frontRef.current) {
        const frontImg = await toPng(frontRef.current, { pixelRatio: 3 });
        pdf.addImage(frontImg, "PNG", 0, 0, 54, 85.6);
      }

      if (backRef.current) {
        pdf.addPage([54, 85.6], "portrait");
        const backImg = await toPng(backRef.current, { pixelRatio: 3 });
        pdf.addImage(backImg, "PNG", 0, 0, 54, 85.6);
      }

      pdf.save(`${safeName}_id_card.pdf`);
      toast.success("PDF downloaded!");
    } catch {
      toast.error("Failed to export PDF");
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="sm" onClick={exportPNG} className="gap-2">
        <Download className="w-4 h-4" />
        PNG
      </Button>
      <Button variant="outline" size="sm" onClick={exportPDF} className="gap-2">
        <FileText className="w-4 h-4" />
        PDF
      </Button>
      <Button variant="outline" size="sm" onClick={handlePrint} className="gap-2">
        <Printer className="w-4 h-4" />
        Print
      </Button>
    </div>
  );
};

function downloadFile(dataUrl: string, filename: string) {
  const link = document.createElement("a");
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

export default ExportToolbar;
