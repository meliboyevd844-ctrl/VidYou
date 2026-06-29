const express = require('express');
const fetch = require('node-fetch');

const router = express.Router();

const API_KEY = process.env.YOUTUBE_API_KEY;
const BASE_URL = 'https://www.googleapis.com/youtube/v3';

/**
 * Yordamchi: YouTube Data API v3 ga so'rov yuborish
 */
async function ytFetch(endpoint, params) {
  const url = new URL(`${BASE_URL}/${endpoint}`);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') {
      url.searchParams.append(k, v);
    }
  });
  url.searchParams.append('key', API_KEY);

  const response = await fetch(url.toString());
  const data = await response.json();

  if (!response.ok || data.error) {
    const errMsg = data?.error?.message || `YouTube API xatosi (${response.status})`;
    const err = new Error(errMsg);
    err.status = response.status >= 400 ? response.status : 502;
    err.details = data?.error;
    throw err;
  }
  return data;
}

/**
 * Video thumbnail URL ni olish
 */
function getThumbnail(thumbnails) {
  if (!thumbnails) return null;
  return (
    thumbnails.maxres?.url ||
    thumbnails.standard?.url ||
    thumbnails.high?.url ||
    thumbnails.medium?.url ||
    thumbnails.default?.url ||
    null
  );
}

/**
 * Ko'rishlar sonini parse qilish
 */
function parseNum(val) {
  if (val === undefined || val === null) return null;
  const n = parseInt(val, 10);
  return Number.isNaN(n) ? null : n;
}

/**
 * ISO 8601 duration -> "4:13" formatga
 */
function parseDuration(iso) {
  if (!iso) return null;
  const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!m) return null;
  const h = parseInt(m[1] || '0', 10);
  const min = parseInt(m[2] || '0', 10);
  const sec = parseInt(m[3] || '0', 10);
  if (h > 0) return `${h}:${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  return `${min}:${String(sec).padStart(2, '0')}`;
}

/**
 * Videolar ro'yxatiga tegishli kanallar avatarini (thumbnail) YouTube API orqali yuklash
 */
async function populateChannelThumbnails(videos) {
  if (!videos || videos.length === 0) return videos;
  const channelIds = [...new Set(videos.map((v) => v.channelId).filter(Boolean))];
  if (channelIds.length === 0) return videos;

  try {
    const channelsData = await ytFetch('channels', {
      part: 'snippet',
      id: channelIds.join(','),
    });
    const channelThumbnails = {};
    (channelsData.items || []).forEach((ch) => {
      channelThumbnails[ch.id] = ch.snippet.thumbnails?.default?.url || ch.snippet.thumbnails?.medium?.url || null;
    });
    videos.forEach((v) => {
      v.channelThumbnail = channelThumbnails[v.channelId] || null;
    });
  } catch (err) {
    console.error('populateChannelThumbnails xatosi:', err.message);
  }
  return videos;
}

/**
 * GET /api/youtube/search?q=...&pageToken=...
 * Video qidirish
 */
router.get('/search', async (req, res) => {
  try {
    const { q, pageToken } = req.query;

    // 1-qadam: qidiruv (faqat video ID larni oladi)
    const searchData = await ytFetch('search', {
      part: 'snippet',
      q: q || 'uzbekistan trending',
      type: 'video',
      maxResults: 20,
      pageToken: pageToken || undefined,
      relevanceLanguage: 'uz',
      regionCode: 'UZ',
      safeSearch: 'moderate',
    });

    const videoIds = (searchData.items || []).map((item) => item.id?.videoId).filter(Boolean);

    if (videoIds.length === 0) {
      return res.json({ videos: [], nextPageToken: null });
    }

    // 2-qadam: video statistikalarini olish
    const detailsData = await ytFetch('videos', {
      part: 'snippet,statistics,contentDetails',
      id: videoIds.join(','),
    });

    const detailsMap = {};
    (detailsData.items || []).forEach((item) => {
      detailsMap[item.id] = item;
    });

    let videos = videoIds
      .map((videoId) => {
        const d = detailsMap[videoId];
        if (!d) return null;
        return {
          videoId,
          title: d.snippet.title,
          description: d.snippet.description || '',
          channelTitle: d.snippet.channelTitle || 'Noma\'lum kanal',
          channelId: d.snippet.channelId || null,
          channelVerified: false,
          publishedAt: d.snippet.publishedAt || null,
          thumbnail: getThumbnail(d.snippet.thumbnails),
          viewCount: parseNum(d.statistics?.viewCount),
          likeCount: parseNum(d.statistics?.likeCount),
          length: parseDuration(d.contentDetails?.duration),
          live: d.snippet.liveBroadcastContent === 'live',
        };
      })
      .filter(Boolean);

    // Kanallar avatarini yuklash
    videos = await populateChannelThumbnails(videos);

    res.json({
      videos,
      nextPageToken: searchData.nextPageToken || null,
    });
  } catch (err) {
    console.error('Search xatosi:', err.message);
    res.status(err.status || 500).json({ error: err.message });
  }
});

/**
 * GET /api/youtube/trending?pageToken=...
 * Trend videolar - YouTube mostPopular chart'i
 */
router.get('/trending', async (req, res) => {
  try {
    const { pageToken } = req.query;

    const data = await ytFetch('videos', {
      part: 'snippet,statistics,contentDetails',
      chart: 'mostPopular',
      regionCode: 'UZ',
      maxResults: 24,
      pageToken: pageToken || undefined,
      videoCategoryId: '',
    });

    let videos = (data.items || []).map((item) => ({
      videoId: item.id,
      title: item.snippet.title,
      description: item.snippet.description || '',
      channelTitle: item.snippet.channelTitle || 'Noma\'lum kanal',
      channelId: item.snippet.channelId || null,
      channelVerified: false,
      publishedAt: item.snippet.publishedAt || null,
      thumbnail: getThumbnail(item.snippet.thumbnails),
      viewCount: parseNum(item.statistics?.viewCount),
      likeCount: parseNum(item.statistics?.likeCount),
      length: parseDuration(item.contentDetails?.duration),
      live: item.snippet.liveBroadcastContent === 'live',
    }));

    // Kanallar avatarini yuklash
    videos = await populateChannelThumbnails(videos);

    res.json({
      videos,
      nextPageToken: data.nextPageToken || null,
    });
  } catch (err) {
    console.error('Trending xatosi:', err.message);
    // Agar UZ region bo'sh qaytarsa, global trending'ni sinab ko'ramiz
    try {
      const data = await ytFetch('videos', {
        part: 'snippet,statistics,contentDetails',
        chart: 'mostPopular',
        regionCode: 'US',
        maxResults: 24,
      });

      let videos = (data.items || []).map((item) => ({
        videoId: item.id,
        title: item.snippet.title,
        description: item.snippet.description || '',
        channelTitle: item.snippet.channelTitle || 'Noma\'lum kanal',
        channelId: item.snippet.channelId || null,
        channelVerified: false,
        publishedAt: item.snippet.publishedAt || null,
        thumbnail: getThumbnail(item.snippet.thumbnails),
        viewCount: parseNum(item.statistics?.viewCount),
        likeCount: parseNum(item.statistics?.likeCount),
        length: parseDuration(item.contentDetails?.duration),
        live: item.snippet.liveBroadcastContent === 'live',
      }));

      // Kanallar avatarini yuklash
      videos = await populateChannelThumbnails(videos);

      res.json({ videos, nextPageToken: data.nextPageToken || null });
    } catch (err2) {
      res.status(err2.status || 500).json({ error: err2.message });
    }
  }
});

/**
 * GET /api/youtube/video/:id
 * Bitta videoning to'liq ma'lumoti
 */
router.get('/video/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const data = await ytFetch('videos', {
      part: 'snippet,statistics,contentDetails',
      id,
    });

    const item = data.items?.[0];
    if (!item) {
      return res.status(404).json({ error: 'Video topilmadi' });
    }

    let channelThumbnail = null;
    let channelSubscribers = null;
    if (item.snippet.channelId) {
      try {
        const channelData = await ytFetch('channels', {
          part: 'snippet,statistics',
          id: item.snippet.channelId,
        });
        const channelItem = channelData.items?.[0];
        if (channelItem) {
          channelThumbnail = channelItem.snippet.thumbnails?.default?.url || channelItem.snippet.thumbnails?.medium?.url || null;
          const subCount = parseNum(channelItem.statistics?.subscriberCount);
          if (subCount !== null) {
            if (subCount >= 1_000_000) {
              channelSubscribers = `${(subCount / 1_000_000).toFixed(1)}M obunachi`;
            } else if (subCount >= 1_000) {
              channelSubscribers = `${(subCount / 1_000).toFixed(1)}ming obunachi`;
            } else {
              channelSubscribers = `${subCount} obunachi`;
            }
          }
        }
      } catch (chErr) {
        console.error('Video kanal ma\'lumotlarini olishda xato:', chErr.message);
      }
    }

    res.json({
      videoId: id,
      title: item.snippet.title,
      description: item.snippet.description || '',
      channelTitle: item.snippet.channelTitle || 'Noma\'lum kanal',
      channelId: item.snippet.channelId || null,
      channelThumbnail,
      channelVerified: false,
      channelSubscribers,
      publishedDate: item.snippet.publishedAt || null,
      thumbnail: getThumbnail(item.snippet.thumbnails),
      viewCount: parseNum(item.statistics?.viewCount),
      likeCount: parseNum(item.statistics?.likeCount),
      commentsCount: parseNum(item.statistics?.commentCount),
      commentsNextPageToken: 'first',
      length: parseDuration(item.contentDetails?.duration),
      live: item.snippet.liveBroadcastContent === 'live',
    });
  } catch (err) {
    console.error('Video olish xatosi:', err.message);
    res.status(err.status || 500).json({ error: err.message });
  }
});

/**
 * GET /api/youtube/comments/:id?pageToken=...
 * Videoning izohlari
 */
router.get('/comments/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { pageToken } = req.query;

    const params = {
      part: 'snippet',
      videoId: id,
      maxResults: 20,
      order: 'relevance',
    };

    if (pageToken && pageToken !== 'first') {
      params.pageToken = pageToken;
    }

    const data = await ytFetch('commentThreads', params);

    const comments = (data.items || []).map((item) => {
      const c = item.snippet.topLevelComment.snippet;
      return {
        id: item.id,
        author: c.authorDisplayName || 'Noma\'lum',
        authorThumbnail: c.authorProfileImageUrl || null,
        authorIsChannelOwner: !!c.authorChannelId,
        text: c.textDisplay || c.textOriginal || '',
        likes: parseNum(c.likeCount) || 0,
        publishedDate: c.publishedAt || null,
        repliesCount: item.snippet.totalReplyCount || 0,
        repliesNextPageToken: null,
      };
    });

    res.json({
      comments,
      nextPageToken: data.nextPageToken || null,
    });
  } catch (err) {
    console.error('Izohlarni olish xatosi:', err.message);
    // Izohlar o'chirilgan bo'lishi mumkin - bu normal holat
    if (err.status === 403) {
      return res.json({ comments: [], nextPageToken: null });
    }
    res.status(err.status || 500).json({ error: err.message });
  }
});

/**
 * GET /api/youtube/related/:id
 * O'xshash videolar
 */
router.get('/related/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Avval video ma'lumotini olish (kalit so'zlar uchun)
    let searchQuery = 'trending';
    try {
      const videoData = await ytFetch('videos', {
        part: 'snippet',
        id,
      });
      const item = videoData.items?.[0];
      if (item) {
        const title = item.snippet.title || '';
        const channel = item.snippet.channelTitle || '';
        // Sarlavhadan birinchi 3 ta so'zni olish
        const words = title.split(/\s+/).slice(0, 4).join(' ');
        searchQuery = words || channel || 'trending';
      }
    } catch (_) {
      // Agar video topilmasa, oddiy qidiruv qilamiz
    }

    const searchData = await ytFetch('search', {
      part: 'snippet',
      q: searchQuery,
      type: 'video',
      maxResults: 15,
      relevanceLanguage: 'uz',
    });

    const videoIds = (searchData.items || [])
      .map((item) => item.id?.videoId)
      .filter((vid) => vid && vid !== id); // Joriy videoni olib tashlash

    if (videoIds.length === 0) {
      return res.json({ videos: [], nextPageToken: null });
    }

    const detailsData = await ytFetch('videos', {
      part: 'snippet,statistics,contentDetails',
      id: videoIds.join(','),
    });

    let videos = (detailsData.items || []).map((item) => ({
      videoId: item.id,
      title: item.snippet.title,
      description: item.snippet.description || '',
      channelTitle: item.snippet.channelTitle || 'Noma\'lum kanal',
      channelId: item.snippet.channelId || null,
      channelVerified: false,
      publishedAt: item.snippet.publishedAt || null,
      thumbnail: getThumbnail(item.snippet.thumbnails),
      viewCount: parseNum(item.statistics?.viewCount),
      length: parseDuration(item.contentDetails?.duration),
      live: item.snippet.liveBroadcastContent === 'live',
    }));

    // Kanallar avatarini yuklash
    videos = await populateChannelThumbnails(videos);

    res.json({ videos, nextPageToken: null });
  } catch (err) {
    console.error('Related xatosi:', err.message);
    res.status(err.status || 500).json({ error: err.message });
  }
});

module.exports = router;
