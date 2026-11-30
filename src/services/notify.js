// Daily reminder notifications (local, no server). Every call is wrapped so a missing/failed module can never crash the app.
let mod; // undefined = not tried yet, null = unavailable
function N() {
  if (mod !== undefined) return mod;
  try {
    // eslint-disable-next-line global-require
    mod = require('expo-notifications');
    mod.setNotificationHandler({
      handleNotification: async () => ({ shouldShowAlert: true, shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
    });
  } catch (e) {
    mod = null;
  }
  return mod;
}
export const notificationsAvailable = () => !!N();

export async function ensureNotificationPermission() {
  const n = N();
  if (!n) return false;
  try {
    if (n.setNotificationChannelAsync) await n.setNotificationChannelAsync('daily-experiment', { name: 'Daily experiment', importance: n.AndroidImportance ? n.AndroidImportance.DEFAULT : 3 });
    const cur = await n.getPermissionsAsync();
    if (cur.granted) return true;
    const asked = await n.requestPermissionsAsync();
    return !!asked.granted;
  } catch (e) {
    return false;
  }
}
export async function cancelReminders() {
  const n = N();
  if (!n) return;
  try { await n.cancelAllScheduledNotificationsAsync(); } catch (e) { /* ignore */ }
}
// items: [{ date: Date, title, body }] -> schedule each one
export async function scheduleReminders(items) {
  const n = N();
  if (!n) return false;
  try {
    await n.cancelAllScheduledNotificationsAsync();
    for (const it of items) {
      if (it.date.getTime() <= Date.now() + 30000) continue;
      const content = { title: it.title, body: it.body };
      try {
        const type = n.SchedulableTriggerInputTypes ? n.SchedulableTriggerInputTypes.DATE : 'date';
        await n.scheduleNotificationAsync({ content, trigger: { type, date: it.date, channelId: 'daily-experiment' } });
      } catch (e1) {
        await n.scheduleNotificationAsync({ content, trigger: it.date }); // older API shape
      }
    }
    return true;
  } catch (e) {
    return false;
  }
}
