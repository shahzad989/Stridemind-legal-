// The two store links, defined once. Before 2026-12-05 the App Store URL was
// retyped in about twenty places; Android went live on Google Play that day
// (app 1.0.12, owner), and adding a second link to every one of those places by
// hand would have left some pages behind. Every download button and in-text
// store link imports from here.
//
// App Store: the numeric id form only. A vanity slug like /app/stridemind 404s.
// Google Play: the bare listing link, with no referrer or tracking parameters,
// as the owner shares it.
export const APP_STORE_URL = 'https://apps.apple.com/app/id6761288997';
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.ibrzsh.stridemind';

// The Google Play release is limited to these countries (owner's choice at
// launch, 2026-12-05: English-speaking only, because every voice and word in
// the app is English). Copy that names where Android is available reads this,
// so widening the release means changing one line.
export const PLAY_COUNTRIES = 'the United States, the United Kingdom, Canada, Australia, New Zealand and Ireland';
