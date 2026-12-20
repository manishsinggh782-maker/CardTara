/**
 * Google AdSense Auto Ads & Manual Display Units Configuration
 *
 * Uses NEXT_PUBLIC_ADSENSE_CLIENT_ID / NEXT_PUBLIC_ADSENSE_TOOLS_SLOT_ID when provided,
 * and defaults to the site's active AdSense Publisher ID and Tools Ad Slot ID.
 */
const DEFAULT_ADSENSE_PUBLISHER_ID = 'ca-pub-4129411618696895';
const DEFAULT_TOOLS_AD_SLOT_ID = '9551281171';

const publisherId =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() || DEFAULT_ADSENSE_PUBLISHER_ID;

const toolsAdSlot =
  process.env.NEXT_PUBLIC_ADSENSE_TOOLS_SLOT_ID?.trim() || DEFAULT_TOOLS_AD_SLOT_ID;

export const ADS_CONFIG = {
  enabled: Boolean(publisherId),
  autoAds: true,
  publisherId,
  toolsAdSlot,
  // Keep false so empty placeholder containers never render without live slot IDs
  showPlaceholders: false,
} as const;
