/** Channels offered by the invoice, quotation, and receipt forms. */
export const SALES_CHANNEL_OPTIONS = [
  { value: "shopee", label: "Shopee", color: "bg-orange-500" },
  { value: "lazada", label: "Lazada", color: "bg-purple-600" },
  { value: "facebook", label: "Facebook", color: "bg-blue-500" },
  { value: "tiktok", label: "TikTok", color: "bg-black" },
  { value: "line", label: "Line", color: "bg-green-500" },
  { value: "other", label: "อื่นๆ", color: "bg-gray-400" },
] as const;

export type SalesChannelValue = (typeof SALES_CHANNEL_OPTIONS)[number]["value"];

export const SALES_CHANNEL_VALUES: readonly SalesChannelValue[] = SALES_CHANNEL_OPTIONS.map((option) => option.value);

const MAX_CUSTOM_SALES_CHANNEL_LENGTH = 100;

export type ParsedSalesChannel =
  | { ok: true; channel: string | null }
  | { ok: false; error: string };

/**
 * Preset names are stored lowercase, matching the form select.
 * Any other single-line value is the label typed into the form's "อื่นๆ" field.
 * Blank means the caller did not choose a channel.
 */
export function parseSalesChannel(value: unknown): ParsedSalesChannel {
  if (value == null || value === "") return { ok: true, channel: null };
  if (typeof value !== "string") return { ok: false, error: "sales_channel must be a string" };

  const trimmed = value.trim();
  if (!trimmed) return { ok: true, channel: null };

  const known = SALES_CHANNEL_VALUES.find((channel) => channel === trimmed.toLowerCase());
  if (known) return { ok: true, channel: known };

  if (trimmed.length > MAX_CUSTOM_SALES_CHANNEL_LENGTH || /[\r\n]/.test(trimmed)) {
    return {
      ok: false,
      error: "sales_channel must be shopee, lazada, facebook, tiktok, line, other, or the same custom label the invoice form saves (one line, at most 100 characters)",
    };
  }

  return { ok: true, channel: trimmed };
}
