// Bike data
const bikes = {
  pulsar150: { name:"Bajaj Pulsar 150", cc:"149cc", cooling:"air-cooled", frontDisc:"240mm", rearDisc:"no", chain:"428", wheel:"17\"", abs:"no", fork:"telescopic", brake:"single-channel" },
  pulsar220: { name:"Bajaj Pulsar 220F", cc:"220cc", cooling:"oil-cooled", frontDisc:"260mm", rearDisc:"no", chain:"428", wheel:"17\"", abs:"no", fork:"telescopic", brake:"single-channel" },
  apache160: { name:"TVS Apache 160", cc:"159cc", cooling:"air-cooled", frontDisc:"270mm", rearDisc:"no", chain:"428", wheel:"17\"", abs:"no", fork:"telescopic", brake:"single-channel" },
  apache200: { name:"TVS Apache 200", cc:"197cc", cooling:"oil-cooled", frontDisc:"270mm", rearDisc:"yes", chain:"520", wheel:"17\"", abs:"dual-channel", fork:"upside-down", brake:"dual-channel" },
  fzv3: { name:"Yamaha FZ V3", cc:"149cc", cooling:"air-cooled", frontDisc:"282mm", rearDisc:"yes", chain:"428", wheel:"17\"", abs:"dual-channel", fork:"telescopic", brake:"dual-channel" },
  mt15: { name:"Yamaha MT-15", cc:"155cc", cooling:"liquid-cooled", frontDisc:"282mm", rearDisc:"yes", chain:"428", wheel:"17\"", abs:"dual-channel", fork:"upside-down", brake:"dual-channel" },
  ns200: { name:"Bajaj NS200", cc:"199cc", cooling:"liquid-cooled", frontDisc:"300mm", rearDisc:"yes", chain:"520", wheel:"17\"", abs:"dual-channel", fork:"upside-down", brake:"dual-channel" },
  r15: { name:"Yamaha R15", cc:"155cc", cooling:"liquid-cooled", frontDisc:"282mm", rearDisc:"yes", chain:"428", wheel:"17\"", abs:"dual-channel", fork:"upside-down", brake:"dual-channel" },
  gixxer: { name:"Suzuki Gixxer", cc:"155cc", cooling:"air-cooled", frontDisc:"266mm", rearDisc:"yes", chain:"428", wheel:"17\"", abs:"dual-channel", fork:"telescopic", brake:"dual-channel" },
  hornet: { name:"Honda Hornet 160", cc:"162cc", cooling:"air-cooled", frontDisc:"276mm", rearDisc:"yes", chain:"428", wheel:"17\"", abs:"dual-channel", fork:"telescopic", brake:"dual-channel" }
};

// Make bikes globally available
window.bikes = bikes;