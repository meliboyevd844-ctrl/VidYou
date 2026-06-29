const fetch = require('node-fetch');

const API_KEY = 'AIzaSyBYaHMpp9Et4W6KDkwE3d-qtNtrqQfzAjc';
const BASE_URL = 'https://www.googleapis.com/youtube/v3';

async function testApi() {
  console.log('=== YouTube Data API v3 test ===\n');

  // 1. Trending videos test
  try {
    const url = `${BASE_URL}/videos?part=snippet,statistics&chart=mostPopular&regionCode=UZ&maxResults=3&key=${API_KEY}`;
    console.log('1. Trend videolar so\'rovi...');
    const res = await fetch(url);
    const data = await res.json();
    if (data.error) {
      console.log('❌ XATO:', JSON.stringify(data.error, null, 2));
    } else {
      console.log('✅ Muvaffaqiyatli! Videolar soni:', data.items?.length);
      data.items?.slice(0, 2).forEach(v => {
        console.log('  -', v.snippet.title.slice(0, 50));
      });
    }
  } catch (e) {
    console.log('❌ Tarmoq xatosi:', e.message);
  }

  // 2. Search test
  try {
    const url = `${BASE_URL}/search?part=snippet&q=uzbekistan&type=video&maxResults=3&key=${API_KEY}`;
    console.log('\n2. Qidiruv so\'rovi...');
    const res = await fetch(url);
    const data = await res.json();
    if (data.error) {
      console.log('❌ XATO:', JSON.stringify(data.error, null, 2));
    } else {
      console.log('✅ Muvaffaqiyatli! Natijalar:', data.items?.length);
    }
  } catch (e) {
    console.log('❌ Tarmoq xatosi:', e.message);
  }
}

testApi();
