const fetch = require('node-fetch');

async function testAPI() {
  try {
    // Test health endpoint
    console.log('🔍 Health Check...');
    let res = await fetch('http://localhost:5000/api/health');
    let data = await res.json();
    console.log('✅ Health:', data);

    // Test search endpoint
    console.log('\n🔍 Testing search for "JavaScript"...');
    res = await fetch('http://localhost:5000/api/youtube/search?q=JavaScript');
    data = await res.json();
    
    if (data.error) {
      console.log('❌ Error:', data.error);
    } else {
      console.log('✅ Search works!');
      console.log('📊 Videos found:', data.results?.length || 0);
      if (data.results && data.results.length > 0) {
        console.log('\n📹 First video:');
        console.log('  - Title:', data.results[0].title);
        console.log('  - Link:', data.results[0].link);
        console.log('  - Video ID:', data.results[0].video_id);
      }
    }

    // Test trending
    console.log('\n🔍 Testing trending videos...');
    res = await fetch('http://localhost:5000/api/youtube/trending');
    data = await res.json();
    
    if (data.error) {
      console.log('❌ Error:', data.error);
    } else {
      console.log('✅ Trending works!');
      console.log('📊 Videos found:', data.results?.length || 0);
      if (data.results && data.results.length > 0) {
        console.log('\n📹 First trending video:');
        console.log('  - Title:', data.results[0].title);
        console.log('  - Link:', data.results[0].link);
      }
    }

  } catch (err) {
    console.error('❌ Error:', err.message);
  }
}

testAPI();
