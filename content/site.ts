/**
 * Language-independent site settings.
 * Replace every value marked PLACEHOLDER before launch.
 */
export const site = {
  name: 'Clearbook Private Services',
  shortName: 'Clearbook',

  // PLACEHOLDER contact details
  email: 'hello@example.com',
  phoneDisplay: '+1 (000) 000-0000',
  phoneHref: 'tel:+10000000000',

  /**
   * While true, the site shows small "Draft — for review" labels next to placeholder legal
   * and disclaimer text. Set to false once your attorney has approved the final wording.
   */
  showReviewMarkers: true,
} as const;
