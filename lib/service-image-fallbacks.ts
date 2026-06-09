import { SERVICE_IMAGE_ALTERNATES } from "@/lib/service-images";
import type { ServiceSlug } from "@/lib/services-data";

export const SERVICE_IMAGE_FALLBACKS =
  SERVICE_IMAGE_ALTERNATES as Record<ServiceSlug, string>;
