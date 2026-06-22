const ids = [
  "1zQ9c3dAGonY436DPzORVqD8InI_z9qza",
  "1JvYfPr4tWp3UimDYX0aTDMuio9BDbFi2",
  "1ktLWcOQ5Z_S9pV2HiwEskrS8AHGmrWnQ",
  "1BEjibfeCRwSX750h8XujEz4S3SWXB9Qb",
  "1jW04XIed2dRYKIPGzofruc5Ywu1PG5PZ",
  "1qCOHKDVkTLqVgR64hpT-oGP_ynSfCgb-",
  "1-_wIbNzeKON70nIPxJvDEhHHmAAC4p5w",
  "1EXeilQTZ_fTnvC5suu6sulkgYp71xhnZ",
  "1Sja73TV9gV_f7AysXAApSzJYRzmSMmu1",
  "1X4weRbY93AsIifSWNRrnXavJBmL1DvV_",
  "1A9hV4HPkJA9wQpbrIZMNJK8TGKTpEtWQ",
  "1TtyV3nRcVYxip-0uGvppS2PK4CHQqzkQ"
];

async function run() {
  for (const id of ids) {
    try {
      const res = await fetch(`https://drive.google.com/file/d/${id}/view`);
      const text = await res.text();
      const match = text.match(/<title>(.*?)<\/title>/);
      console.log(`${id} | ${match ? match[1].replace(' - Google Drive', '') : 'Unknown'}`);
    } catch (e) {
      console.error(`${id} | Error: ${e.message}`);
    }
  }
}
run().catch((err) => {
  console.error('Fatal error in fetch script:', err);
  process.exit(1);
});
