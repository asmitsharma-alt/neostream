const ids = [
  "1hrZhtCypLBCfSfHLrOAbu3lBCzn_UzmW",
  "1X49EqQq_TDEmnxwH-GGd60d7UQRlB2_N",
  "1JP0Lzi_RK8Kc5aXYVCJd15gKbHEN9Yqh",
  "1JmBcDShvFSrWR6M5DniG_Nv0rIOj4IyW",
  "1sxn9Vtjc95ZLP9MzY_IR3tpenRd2P5Mg",
  "1TntQJYMGCBO3KCuG3SCQf-HLepE_36u1",
  "1piAhRPIBr5ZsKhWdQkQhjVVCbvm3-rrY",
  "1E6ToDtzDyarkm0hIn5Q1kxsDFvnHJVGh",
  "1r396X3aBCxBM2x6G_SQPn9VO7HAqcCq-"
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
  console.error('Fatal error in fetch_special script:', err);
  process.exit(1);
});
