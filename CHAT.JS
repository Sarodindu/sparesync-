// Chat module
let userBike = null;

window.handleChat = function() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  addMessage(msg, 'user');
  input.value = '';

  const lower = msg.toLowerCase();

  let detectedBike = null;
  Object.entries(bikes).forEach(([key, b]) => {
    if (lower.includes(key) || lower.includes(b.name.toLowerCase()) || lower.includes(b.name.split(' ').pop().toLowerCase())) {
      detectedBike = key;
    }
  });

  if (detectedBike) {
    userBike = detectedBike;
    addMessage(`✅ Source bike set to <b>${bikes[detectedBike].name}</b>. Now ask about a part (e.g., front fork, chain sprocket)`, 'bot');
    return;
  }

  const matchedPart = parts.find(p => 
    lower.includes(p.id.replace('_',' ')) || lower.includes(p.name.toLowerCase())
  );

  if (!matchedPart) {
    addMessage('❌ Part not recognized. Try: front disc, rear shock, abs module, chain sprocket...', 'bot');
    return;
  }

  if (!userBike) {
    addMessage('⚠️ Please tell me your bike first (e.g., "my bike is ns200" or "I have pulsar 150")', 'bot');
    return;
  }

  const sourceBike = bikes[userBike];
  let suggestions = [];
  Object.keys(bikes).forEach(k => {
    if (k === userBike) return;
    let match = 0;
    matchedPart.crit.forEach(c => {
      if (bikes[k][c] === sourceBike[c]) match++;
    });
    const total = matchedPart.crit.length || 1;
    const pct = Math.round((match / total) * 100);
    suggestions.push({ name: bikes[k].name, pct, key: k });
  });

  suggestions.sort((a,b) => b.pct - a.pct);
  let reply = `<b>${matchedPart.name}</b> from <b>${sourceBike.name}</b> → donor compatibility:<br>`;
  suggestions.slice(0,6).forEach(s => {
    const color = s.pct >= 70 ? '#10b981' : (s.pct >= 40 ? '#fbbf24' : '#9ca3af');
    reply += `<span style="color:${color}">• ${s.name} (${s.pct}%)</span><br>`;
  });
  addMessage(reply, 'bot');
};

function addMessage(text, sender) {
  const chat = document.getElementById('chatMessages');
  const msgDiv = document.createElement('div');
  msgDiv.className = `message ${sender}`;
  msgDiv.innerHTML = text;
  chat.appendChild(msgDiv);
  chat.scrollTop = chat.scrollHeight;
}

// Modal chat functions
window.openChatModal = function(sellerName, phone) {
  document.getElementById('modalSellerInfo').innerText = `Chat with ${sellerName} (${phone})`;
  document.getElementById('chatModalMessages').innerHTML = '';
  document.getElementById('chatModal').classList.add('active');
};

window.closeChatModal = function() {
  document.getElementById('chatModal').classList.remove('active');
};

window.sendModalMessage = function() {
  const input = document.getElementById('modalChatInput');
  const txt = input.value.trim();
  if (!txt) return;
  
  const msgContainer = document.getElementById('chatModalMessages');
  
  const buyerMsg = document.createElement('div');
  buyerMsg.className = 'modal-message buyer';
  buyerMsg.innerText = txt;
  msgContainer.appendChild(buyerMsg);
  
  input.value = '';
  msgContainer.scrollTop = msgContainer.scrollHeight;
  
  setTimeout(() => {
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'modal-message seller';
    typingIndicator.innerText = '...';
    typingIndicator.style.opacity = '0.7';
    msgContainer.appendChild(typingIndicator);
    msgContainer.scrollTop = msgContainer.scrollHeight;
    
    setTimeout(() => {
      msgContainer.removeChild(typingIndicator);
      const reply = document.createElement('div');
      reply.className = 'modal-message seller';
      reply.innerText = 'Thanks for your message. The seller will respond shortly.';
      msgContainer.appendChild(reply);
      msgContainer.scrollTop = msgContainer.scrollHeight;
    }, 1500);
  }, 500);
};
