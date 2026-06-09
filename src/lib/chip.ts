type ChipPurchasePayload = {
  client: {
    email: string;
    full_name: string;
  };
  purchase: {
    products: Array<{
      name: string;
      price: number;
    }>;
    currency: "MYR";
    reference: string;
    success_redirect: string;
    failure_redirect: string;
    cancel_redirect: string;
    success_callback: string;
    send_receipt?: boolean;
    platform?: "web" | "api";
    creator_agent?: string;
    payment_method_whitelist?: string[];
  };
  brand_id: string;
};

type ChipPurchaseResponse = {
  id: string;
  status: string;
  checkout_url?: string;
};

export function isChipConfigured() {
  return Boolean(process.env.CHIP_SECRET_KEY && process.env.CHIP_BRAND_ID && process.env.CHIP_API_URL);
}

export async function createChipPurchase(payload: Omit<ChipPurchasePayload, "brand_id">) {
  if (!process.env.CHIP_SECRET_KEY || !process.env.CHIP_BRAND_ID || !process.env.CHIP_API_URL) {
    throw new Error("CHIP payment is not configured.");
  }

  const response = await fetch(`${process.env.CHIP_API_URL}/purchases/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.CHIP_SECRET_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...payload,
      brand_id: process.env.CHIP_BRAND_ID,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`CHIP purchase failed: ${errorText}`);
  }

  return response.json() as Promise<ChipPurchaseResponse>;
}

export function extractChipPurchaseId(payload: unknown) {
  if (!payload || typeof payload !== "object") {
    return null;
  }

  const record = payload as Record<string, unknown>;
  if (typeof record.id === "string") {
    return record.id;
  }

  const purchase = record.purchase;
  if (purchase && typeof purchase === "object" && typeof (purchase as Record<string, unknown>).id === "string") {
    return (purchase as Record<string, string>).id;
  }

  return null;
}

export function isChipPaidEvent(payload: unknown) {
  if (!payload || typeof payload !== "object") {
    return false;
  }

  const record = payload as Record<string, unknown>;
  return record.event_type === "purchase.paid" || record.status === "paid";
}
