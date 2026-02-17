// Parts data
const parts = [
  { id:"front_disc", name:"Front Disc Rotor", crit:["frontDisc","wheel","brake"] },
  { id:"rear_disc", name:"Rear Disc Rotor", crit:["rearDisc","wheel","brake"] },
  { id:"front_caliper", name:"Front Caliper", crit:["frontDisc","brake"] },
  { id:"rear_caliper", name:"Rear Caliper", crit:["rearDisc","brake"] },
  { id:"master_cyl", name:"Master Cylinder", crit:["brake"] },
  { id:"chain_sprocket", name:"Chain & Sprocket", crit:["chain","cc"] },
  { id:"front_fork", name:"Front Fork", crit:["fork","wheel"] },
  { id:"rear_shock", name:"Rear Shock", crit:["cc","wheel"] },
  { id:"engine_mount", name:"Engine Mount", crit:["cc"] },
  { id:"ecu", name:"ECU", crit:["cc","cooling"] },
  { id:"radiator", name:"Radiator", crit:["cooling"] },
  { id:"abs_module", name:"ABS Unit", crit:["abs","brake"] },
  { id:"front_wheel", name:"Front Wheel", crit:["wheel"] },
  { id:"rear_wheel", name:"Rear Wheel", crit:["wheel","chain"] },
  { id:"clutch_plate", name:"Clutch Plates", crit:["cc"] },
  { id:"speedo", name:"Speedometer", crit:["wheel"] },
  { id:"headlight", name:"Headlight", crit:["cc"] },
  { id:"tail_light", name:"Tail Light", crit:[] },
  { id:"indicators", name:"Turn signals", crit:[] },
  { id:"fuel_tank", name:"Fuel Tank", crit:["cc"] },
  { id:"handlebar", name:"Handlebar", crit:["fork"] },
  { id:"exhaust", name:"Exhaust", crit:["cc","cooling"] },
  { id:"airbox", name:"Airbox", crit:["cc"] },
  { id:"battery", name:"Battery", crit:["cc"] },
  { id:"starter", name:"Starter motor", crit:["cc"] },
  { id:"swingarm", name:"Swingarm", crit:["wheel","chain"] },
  { id:"front_mudguard", name:"Front fender", crit:["wheel","fork"] },
  { id:"rear_mudguard", name:"Rear fender", crit:["wheel"] }
];

window.parts = parts;