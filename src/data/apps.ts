export type AppEntry = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
  privacySlug?: string;
};

export const apps: AppEntry[] = [
  {
    slug: "one-punch",
    name: "One Punch — Home Workout",
    tagline: "A One Punch Man-inspired daily routine. No equipment, no excuses.",
    image: "/images/one_punch.png",
    appStoreUrl: "https://apps.apple.com/app/id1565731949",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.daewonkim.opmworkout",
    privacySlug: "one-punch",
  },
  {
    slug: "yt-subs-count",
    name: "YT Subs Count",
    tagline: "Track subscribers, watch time, and monetization progress for your YouTube channel.",
    image: "/images/subs_count.png",
    appStoreUrl: "https://apps.apple.com/ca/app/subscribers-count-for-youtube/id1602927954",
    privacySlug: "yt-subs-count",
  },
  {
    slug: "gym-timer-pro",
    name: "Gym Timer Pro — Interval",
    tagline: "An elegant interval timer for HIIT, Tabata, and circuit training.",
    image: "/images/timer.png",
    appStoreUrl: "https://apps.apple.com/ca/app/gym-timer-pro/id1539358626",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.daewonkim.timer",
  },
];
