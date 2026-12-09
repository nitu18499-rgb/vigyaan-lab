// Daily reminder notifications are switched OFF in this build.
// (They need an extra native package; a crash at start-up was traced to it, so it is left out for now.)
// The rest of the app already handles "not available", so nothing else needs to change.
export const notificationsAvailable = () => false;
export async function ensureNotificationPermission() { return false; }
export async function cancelReminders() { /* nothing to cancel */ }
export async function scheduleReminders() { return false; }
