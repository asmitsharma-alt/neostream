async function run() {
  try {
    const res = await fetch(`https://drive.google.com/file/d/1rbWtnoo65nDKBPs7UVGJUGKgnE8JYSfj/view`);
    const text = await res.text();
    const match = text.match(/<title>(.*?)<\/title>/);
    console.log(`Title: ${match ? match[1].replace(' - Google Drive', '') : 'Unknown'}`);
  } catch (e) {
    console.log(`Error`);
  }
}
run();
