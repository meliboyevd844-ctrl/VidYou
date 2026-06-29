export function formatViewCount(count) {
  if (count === null || count === undefined) return '0 marta ko\'rilgan';
  const num = typeof count === 'string' ? parseInt(count.replace(/[^\d]/g, ''), 10) : count;
  if (!num || Number.isNaN(num)) return '0 marta ko\'rilgan';
  
  if (num >= 1_000_000_000) {
    const val = num / 1_000_000_000;
    return `${val % 1 === 0 ? val.toFixed(0) : val.toFixed(1)} mlrd marta ko'rilgan`;
  }
  if (num >= 1_000_000) {
    const val = num / 1_000_000;
    return `${val % 1 === 0 ? val.toFixed(0) : val.toFixed(1)} mln marta ko'rilgan`;
  }
  if (num >= 1_000) {
    const val = num / 1_000;
    return `${val % 1 === 0 ? val.toFixed(0) : val.toFixed(1)} ming marta ko'rilgan`;
  }
  return `${num} marta ko'rilgan`;
}

// Layk va izoh sonlari uchun (so'z qo'shmasdan, faqat raqamni formatlaydi)
export function formatCount(count) {
  if (count === null || count === undefined) return '0';
  const num = typeof count === 'string' ? parseInt(count.replace(/[^\d]/g, ''), 10) : count;
  if (!num || Number.isNaN(num)) return '0';
  if (num >= 1_000_000_000) {
    const val = num / 1_000_000_000;
    return `${val % 1 === 0 ? val.toFixed(0) : val.toFixed(1)} mlrd`;
  }
  if (num >= 1_000_000) {
    const val = num / 1_000_000;
    return `${val % 1 === 0 ? val.toFixed(0) : val.toFixed(1)} mln`;
  }
  if (num >= 1_000) {
    const val = num / 1_000;
    return `${val % 1 === 0 ? val.toFixed(0) : val.toFixed(1)} ming`;
  }
  return `${num}`;
}

export function formatTimeAgo(dateString) {
  if (!dateString) return '';

  const date = new Date(dateString);
  // SerpApi ko'pincha "2 months ago", "3 kun oldin" kabi tayyor matn qaytaradi -
  // bunday holda ISO sana sifatida parse qilib bo'lmaydi, shu matnni o'zini ko'rsatamiz
  if (Number.isNaN(date.getTime())) {
    return dateString;
  }

  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

  const intervals = [
    { label: 'yil', secs: 31536000 },
    { label: 'oy', secs: 2592000 },
    { label: 'hafta', secs: 604800 },
    { label: 'kun', secs: 86400 },
    { label: 'soat', secs: 3600 },
    { label: 'daqiqa', secs: 60 },
  ];

  for (const { label, secs } of intervals) {
    const value = Math.floor(seconds / secs);
    if (value >= 1) return `${value} ${label} oldin`;
  }
  return 'hozirgina';
}

// ISO 8601 davomiylikni (PT4M13S) "4:13" formatga o'tkazadi
export function formatDuration(isoDuration) {
  if (!isoDuration) return '';
  const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return '';
  const [, h, m, s] = match;
  const hours = parseInt(h || '0', 10);
  const minutes = parseInt(m || '0', 10);
  const seconds = parseInt(s || '0', 10);

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}
