import type { Metadata } from "next";
import { demoInvitation } from "@/lib/data";
import { MotionSereneTemplate } from "@/components/templates/MotionSereneTemplate";

export const metadata: Metadata = {
  title: "Motion Serene — Wedding Invitation Preview",
  description:
    "Animated botanical overlays with minimalist elegance. A gentle motion-driven wedding invitation template.",
};

export default function MotionSerenePreviewPage() {
  return <MotionSereneTemplate invitation={demoInvitation} />;
}
