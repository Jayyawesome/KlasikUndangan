import { demoInvitation, type InvitationData } from "@/lib/data";

export type InvitationRow = {
  id: string;
  slug: string;
  status: string;
  couple_name: string | null;
  data: unknown;
  updated_at: string;
};

export function invitationDataFromRow(row: Pick<InvitationRow, "id" | "slug" | "data">): InvitationData {
  const data = row.data && typeof row.data === "object" ? row.data : {};
  const partial = data as Partial<InvitationData>;

  return {
    ...demoInvitation,
    ...partial,
    couple: {
      ...demoInvitation.couple,
      ...partial.couple,
    },
    event: {
      ...demoInvitation.event,
      ...partial.event,
    },
    gift: {
      ...demoInvitation.gift,
      ...partial.gift,
    },
    settings: {
      ...demoInvitation.settings,
      ...partial.settings,
    },
    id: row.id,
    slug: row.slug,
  };
}

export function coupleNameFromInvitation(invitation: InvitationData) {
  return `${invitation.couple.bride} & ${invitation.couple.groom}`;
}
