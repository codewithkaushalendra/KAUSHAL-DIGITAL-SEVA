const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

function parseTimeToMinutes(hhmm) {
  if (!hhmm || typeof hhmm !== 'string' || !hhmm.includes(':')) return 0;
  const [h, m] = hhmm.split(':').map(Number);
  return (Number.isFinite(h) ? h : 0) * 60 + (Number.isFinite(m) ? m : 0);
}

export function formatTime12h(hhmm) {
  if (!hhmm || !hhmm.includes(':')) return hhmm || '';
  const [hRaw, mRaw] = hhmm.split(':').map(Number);
  const period = hRaw >= 12 ? 'PM' : 'AM';
  const hour = hRaw % 12 === 0 ? 12 : hRaw % 12;
  const min = String(mRaw).padStart(2, '0');
  return `${hour}:${min} ${period}`;
}

/**
 * Automatically determines whether the shop is Open Now, Opens Soon, or Closed Now
 * from the live clock, configured open/close times, and weekly holidays.
 */
export function computeShopStatus(shopInfo, now = new Date()) {
  const currentDay = DAY_NAMES[now.getDay()];
  const holidays = Array.isArray(shopInfo?.weeklyHolidays) ? shopInfo.weeklyHolidays : [];
  const isHoliday = holidays.includes(currentDay);

  const openMinutes = parseTimeToMinutes(shopInfo?.openTime || '09:00');
  const closeMinutes = parseTimeToMinutes(shopInfo?.closeTime || '21:00');
  const opensSoonWindow = Number(shopInfo?.opensSoonMinutes ?? 60);
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  if (isHoliday) {
    return {
      status: 'Closed Now',
      variant: 'closed',
      reason: `Weekly Holiday (${currentDay})`,
      nextInfo: `Reopens on next working day at ${formatTime12h(shopInfo?.openTime || '09:00')}`,
    };
  }

  if (currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
    const minsLeft = closeMinutes - currentMinutes;
    const closingSoon = minsLeft <= 45;
    return {
      status: 'Open Now',
      variant: 'open',
      reason: closingSoon
        ? `Closes in ${minsLeft} min (${formatTime12h(shopInfo.closeTime)})`
        : `Open until ${formatTime12h(shopInfo.closeTime)}`,
      nextInfo: `Today: ${formatTime12h(shopInfo.openTime)} – ${formatTime12h(shopInfo.closeTime)}`,
    };
  }

  if (currentMinutes < openMinutes && openMinutes - currentMinutes <= opensSoonWindow) {
    const minsUntilOpen = openMinutes - currentMinutes;
    return {
      status: 'Opens Soon',
      variant: 'soon',
      reason: `Opens in ${minsUntilOpen} min (${formatTime12h(shopInfo.openTime)})`,
      nextInfo: `Today: ${formatTime12h(shopInfo.openTime)} – ${formatTime12h(shopInfo.closeTime)}`,
    };
  }

  return {
    status: 'Closed Now',
    variant: 'closed',
    reason:
      currentMinutes < openMinutes
        ? `Opens today at ${formatTime12h(shopInfo.openTime)}`
        : `Closed for today (Opens ${formatTime12h(shopInfo.openTime)})`,
    nextInfo: `Working Hours: ${formatTime12h(shopInfo.openTime)} – ${formatTime12h(shopInfo.closeTime)}`,
  };
}

/**
 * Computes expiry status for job/form notifications.
 */
export function getNotificationExpiry(lastDateStr, now = new Date()) {
  if (!lastDateStr) {
    return { label: 'Check Portal', tone: 'active', daysLeft: null };
  }
  if (/ongoing|open|year-round/i.test(lastDateStr)) {
    return { label: 'Open / Ongoing', tone: 'active', daysLeft: null };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(lastDateStr).trim())) {
    return { label: 'Official Portal', tone: 'active', daysLeft: null };
  }
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(`${lastDateStr}T23:59:59`);
  if (Number.isNaN(target.getTime())) {
    return { label: 'Check Portal', tone: 'active', daysLeft: null };
  }
  const diffDays = Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)) - 1;
  if (diffDays < 0) {
    return { label: 'Expired', tone: 'expired', daysLeft: diffDays };
  }
  if (diffDays === 0) {
    return { label: 'Last Day Today', tone: 'urgent', daysLeft: 0 };
  }
  if (diffDays <= 7) {
    return { label: `Expiring in ${diffDays}d`, tone: 'urgent', daysLeft: diffDays };
  }
  return { label: `${diffDays}d Left`, tone: 'active', daysLeft: diffDays };
}
