import { StudioTemplateEditor } from "@/components/StudioTemplateEditor";
import { demoInvitation, templates } from "@/lib/data";

export default function StudioPage() {
  const initialInvitation = {
    ...demoInvitation,
    templateSlug: "elegant-jemputan-gold",
  };

  return <StudioTemplateEditor initialInvitation={initialInvitation} templates={templates} />;
}
