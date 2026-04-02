const REDUCED_START_HOUR = 13; // 1pm UTC
const REDUCED_END_HOUR = 19;   // 7pm UTC

function isReducedLimits() {
  const now = new Date();
  const day = now.getUTCDay();   // 0 = Sunday, 6 = Saturday
  const hour = now.getUTCHours();

  const isWeekday = day >= 1 && day <= 5;
  const isInWindow = hour >= REDUCED_START_HOUR && hour < REDUCED_END_HOUR;

  return isWeekday && isInWindow;
}

function drawIcon(size, reduced) {
  const canvas = new OffscreenCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 1;

  // White filled circle
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  const color = reduced ? '#d32f2f' : '#2e7d32';
  const strokeW = Math.max(1, size * 0.09);
  const margin = size * 0.27;

  ctx.strokeStyle = color;
  ctx.lineWidth = strokeW;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (reduced) {
    // Red X
    ctx.beginPath();
    ctx.moveTo(margin, margin);
    ctx.lineTo(size - margin, size - margin);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(size - margin, margin);
    ctx.lineTo(margin, size - margin);
    ctx.stroke();
  } else {
    // Green checkmark
    ctx.beginPath();
    ctx.moveTo(margin, cy);
    ctx.lineTo(cx - size * 0.05, size - margin);
    ctx.lineTo(size - margin, margin);
    ctx.stroke();
  }

  return ctx.getImageData(0, 0, size, size);
}

function updateIcon() {
  const reduced = isReducedLimits();

  chrome.action.setIcon({
    imageData: {
      16: drawIcon(16, reduced),
      32: drawIcon(32, reduced),
      48: drawIcon(48, reduced),
      128: drawIcon(128, reduced),
    }
  });

  chrome.action.setTitle({
    title: reduced
      ? 'Reduced limits active (Mon–Fri 13:00–19:00 UTC)'
      : 'Full limits available'
  });
}

// Run on install and browser startup
chrome.runtime.onInstalled.addListener(updateIcon);
chrome.runtime.onStartup.addListener(updateIcon);

// Check every minute
chrome.alarms.create('checkLimits', { periodInMinutes: 1 });
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'checkLimits') updateIcon();
});
