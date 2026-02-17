// Main initialization and setup
(function() {
  // Populate dropdowns
  const srcSelect = document.getElementById('srcBike');
  const tgtSelect = document.getElementById('tgtBike');
  const partSelect = document.getElementById('partSelect');
  
  Object.keys(bikes).forEach(k => { 
    const opt1 = new Option(bikes[k].name, k);
    const opt2 = new Option(bikes[k].name, k);
    srcSelect.add(opt1); 
    tgtSelect.add(opt2); 
  });
  
  parts.forEach(p => partSelect.add(new Option(p.name, p.id)));

  srcSelect.value = 'pulsar150';
  tgtSelect.value = 'ns200';
  partSelect.value = 'front_disc';

  // Tab switching
  document.querySelectorAll('.tab-btn').forEach(b => b.addEventListener('click', e => {
    document.querySelectorAll('.tab-btn').forEach(bb => bb.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    b.classList.add('active');
    document.getElementById(b.dataset.panel + 'Panel').classList.add('active');
  }));

  // Initialize marketplace
  if (typeof renderMarketplace === 'function') {
    renderMarketplace();
  }

  // Add initial chat message
  setTimeout(() => {
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages && chatMessages.children.length <= 1) {
      const addMessage = window.addMessage || function(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}`;
        msgDiv.innerHTML = text;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
      };
      addMessage('💡 Try: "my bike is fz v3" then "front fork compatibility"', 'bot');
    }
  }, 500);

  // Enter key listeners
  document.getElementById('chatInput')?.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (typeof handleChat === 'function') handleChat();
    }
  });

  document.getElementById('modalChatInput')?.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (typeof sendModalMessage === 'function') sendModalMessage();
    }
  });
})();