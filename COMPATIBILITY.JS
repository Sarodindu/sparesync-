// Compatibility module
window.initiateCompatibility = function() {
  const srcSelect = document.getElementById('srcBike');
  const tgtSelect = document.getElementById('tgtBike');
  const partSelect = document.getElementById('partSelect');
  
  const srcKey = srcSelect.value;
  const tgtKey = tgtSelect.value;
  const partId = partSelect.value;
  
  if (!srcKey || !tgtKey || !partId) return alert('select all fields');

  const srcBike = bikes[srcKey];
  const tgtBike = bikes[tgtKey];
  const part = parts.find(p => p.id === partId);

  document.getElementById('sourceTag').innerText = srcBike.name.split(' ').slice(0,2).join(' ');
  document.getElementById('targetTag').innerText = tgtBike.name.split(' ').slice(0,2).join(' ');

  let topHtml = '';
  part.crit.slice(0,3).forEach(c => {
    topHtml += `<div class="tech-item"><div class="tech-label">${c}</div><div class="tech-value">${srcBike[c]||'—'} → ${tgtBike[c]||'—'}</div></div>`;
  });
  
  document.getElementById('techComparisonTop').innerHTML = topHtml;
  document.getElementById('detailedSpecs').innerHTML = `
    <div><span class="spec-title">DISPLACEMENT</span> ${srcBike.cc} → ${tgtBike.cc}</div>
    <div><span class="spec-title">COOLING</span> ${srcBike.cooling} → ${tgtBike.cooling}</div>
    <div><span class="spec-title">CHAIN</span> ${srcBike.chain} → ${tgtBike.chain}</div>
    <div><span class="spec-title">BRAKE</span> ${srcBike.brake} → ${tgtBike.brake}</div>
  `;

  const overlay = document.getElementById('fusionOverlay');
  overlay.classList.add('active');

  setTimeout(() => {
    overlay.classList.remove('active');
    let matchCount = 0;
    let itemsHtml = '';
    
    part.crit.forEach(c => {
      const sVal = srcBike[c];
      const tVal = tgtBike[c];
      const isMatch = sVal === tVal;
      if (isMatch) matchCount++;
      const statusClass = isMatch ? 'green' : 'red';
      const symbol = isMatch ? '✅' : '❌';
      itemsHtml += `<div class="criterion-item"><span style="flex:1; text-transform:capitalize;">${c} : ${sVal} → ${tVal}</span><span class="match-badge ${statusClass}">${symbol} ${isMatch ? 'match' : 'mismatch'}</span></div>`;
    });
    
    const total = part.crit.length || 1;
    const percent = Math.round((matchCount / total) * 100);
    let verdict = percent === 100 ? '✅ FULLY COMPATIBLE — direct fit' : percent >= 70 ? '🟢 GOOD MATCH — minor mods' : percent >= 40 ? '🟡 PARTIAL — significant work' : '🔴 POOR / NOT COMPATIBLE';
    const circleStyle = `background: conic-gradient(#10b981 0% ${percent}%, #3f3f46 ${percent}% 100%);`;
    const resultHtml = `<div class="part-title">${part.name}</div><div class="criteria-grid">${itemsHtml}</div><div style="display:flex; flex-direction:column; align-items:center; gap:0.8rem"><div class="score-circle" style="${circleStyle}"><span style="background:#121418; padding:0.4rem 1rem; border-radius:4rem;">${percent}%</span></div><div class="score-label ${percent>=70?'green-text':'gold-text'}">${verdict}</div></div>`;
    
    document.getElementById('resultPanel').innerHTML = resultHtml;
    document.getElementById('resultPanel').classList.add('visible');
  }, 4000);
};