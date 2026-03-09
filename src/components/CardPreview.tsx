import { useState, useRef, useCallback } from "react";
import { EmployeeData } from "@/types/employee";
import CardFront from "./CardFront";
import CardBack from "./CardBack";
import { Button } from "@/components/ui/button";
import { RotateCw } from "lucide-react";

interface CardPreviewProps {
  data: EmployeeData;
  frontRef: React.RefObject<HTMLDivElement>;
  backRef: React.RefObject<HTMLDivElement>;
}

const CardPreview = ({ data, frontRef, backRef }: CardPreviewProps) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;

    cardRef.current.style.setProperty("--holo-x", `${x}px`);
    cardRef.current.style.setProperty("--holo-y", `${y}px`);
    cardRef.current.style.setProperty("--bg-x", `${(x / rect.width) * 100}%`);
    cardRef.current.style.setProperty("--bg-y", `${(y / rect.height) * 100}%`);
    cardRef.current.style.setProperty("--tilt-x", `${rotateX}deg`);
    cardRef.current.style.setProperty("--tilt-y", `${rotateY}deg`);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--tilt-x", "0deg");
    cardRef.current.style.setProperty("--tilt-y", "0deg");
    cardRef.current.style.setProperty("--bg-x", "50%");
    cardRef.current.style.setProperty("--bg-y", "50%");
  }, []);

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-muted-foreground">
          {isFlipped ? "Back Side" : "Front Side"}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsFlipped(!isFlipped)}
          className="gap-2"
        >
          <RotateCw className="w-4 h-4" />
          Flip Card
        </Button>
      </div>

      <div
        ref={cardRef}
        className="cursor-pointer holo-card-wrapper"
        style={{
          perspective: "1000px",
          ["--tilt-x" as string]: "0deg",
          ["--tilt-y" as string]: "0deg",
          ["--bg-x" as string]: "50%",
          ["--bg-y" as string]: "50%",
        }}
        onClick={() => setIsFlipped(!isFlipped)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div
          className="relative transition-transform duration-700"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(var(--tilt-x)) rotateY(${isFlipped ? "180deg" : "0deg"}) rotateY(var(--tilt-y))`,
            transition: "transform 0.7s cubic-bezier(0.4,0,0.2,1)",
          }}
        >
          {/* Front */}
          <div className="card-shadow rounded-lg overflow-hidden holo-shine" style={{ backfaceVisibility: "hidden" }}>
            <div ref={frontRef}>
              <CardFront data={data} />
            </div>
          </div>

          {/* Back */}
          <div
            className="absolute top-0 left-0 card-shadow rounded-lg overflow-hidden holo-shine"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <div ref={backRef}>
              <CardBack data={data} />
            </div>
          </div>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">Click card to flip</p>
    </div>
  );
};

export default CardPreview;
