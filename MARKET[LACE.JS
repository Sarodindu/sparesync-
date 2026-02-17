// Marketplace module
let listings = window.loadListings ? window.loadListings() : [];

if (listings.length === 0) {
  listings = [
    { name:"Front Disc Rotor 300mm", category:"brake", spec:"NS200 · 300mm floating", price:2850, seller:"MotoSpares", loc:"Delhi", phone:"+91 98765 43210", imgData:[] },
    { name:"Chain Sprocket 520", category:"transmission", spec:"Pulsar/NS · heavy duty", price:1950, seller:"GearUP", loc:"Mumbai", phone:"+91 99887 66554", imgData:[] },
    { name:"USD Fork 41mm", category:"suspension", spec:"Apache 200 · fully adjustable", price:12500, seller:"RideTech", loc:"B'lore", phone:"+91 91234 56789", imgData:[] },
    { name:"Radiator + fan", category:"engine", spec:"MT-15 / R15", price:5200, seller:"CoolBikes", loc:"Chennai", phone:"+91 98765 12345", imgData:[] },
  ];
}

window.previewImages = function() {
  const files = document.getElementById('imageUpload').files;
  const preview = document.getElementById('imagePreview');
  preview.innerHTML = '';
  window.selectedImages = [];
  for (let i=0; i<Math.min(files.length, 3); i++) {
    const reader = new FileReader();
    reader.onload = e => {
      const img = document.createElement('img');
      img.src = e.target.result;
      img.className = 'preview-img';
      preview.appendChild(img);
      window.selectedImages.push(e.target.result);
    };
    reader.readAsDataURL(files[i]);
  }
};

window.toggleListingForm = function() {
  document.getElementById('listingForm').classList.toggle('visible');
};

window.publishListing = function() {
  const name = document.getElementById('partName').value;
  const cat = document.getElementById('partCategory').value;
  const spec = document.getElementById('partSpec').value;
  const price = document.getElementById('partPrice').value;
  const seller = document.getElementById('sellerName').value;
  const loc = document.getElementById('sellerLocation').value;
  const phone = document.getElementById('sellerPhone').value;
  
  if (!name || !cat || !spec || !price || !seller || !loc || !phone) return alert('Please fill all fields including contact number');
  
  const newListing = { name, category:cat, spec, price:Number(price), seller, loc, phone, imgData: window.selectedImages.slice() };
  listings.unshift(newListing);
  
  if (window.saveListings) {
    window.saveListings(listings);
  }
  
  toggleListingForm();
  
  document.getElementById('partName').value = '';
  document.getElementById('partSpec').value = '';
  document.getElementById('partPrice').value = '';
  document.getElementById('sellerName').value = '';
  document.getElementById('sellerLocation').value = '';
  document.getElementById('sellerPhone').value = '';
  document.getElementById('imagePreview').innerHTML = '';
  window.selectedImages = [];
  renderMarketplace();
};

window.renderMarketplace = function() {
  const f = document.getElementById('marketCategory')?.value || 'all';
  const filtered = listings.filter(i => f === 'all' ? true : i.category === f);
  const grid = document.getElementById('marketGrid');
  
  grid.innerHTML = filtered.map(item => {
    const imgHtml = item.imgData && item.imgData.length 
      ? `<img class="product-img" src="${item.imgData[0]}" alt="part">` 
      : `<div class="no-image">📷 no preview</div>`;
    return `
    <div class="product-card">
      <div class="product-img-wrapper">${imgHtml}</div>
      <div class="product-category">${item.category}</div>
      <div class="product-name">${item.name}</div>
      <div class="product-spec">${item.spec}</div>
      <div class="product-price">₹${item.price}</div>
      <div class="product-seller">
        <div class="seller-primary">
          <span class="seller-name"><span>👤</span> ${item.seller}</span>
          <span class="seller-location"><span>📍</span> ${item.loc}</span>
        </div>
        <div class="seller-contact">
          <span class="contact-icon">📞</span>
          <span class="contact-number">${item.phone || '+91 00000 00000'}</span>
        </div>
        <div class="action-row">
          <button class="contact-btn" onclick="openChatModal('${item.seller}', '${item.phone}')">💬 CHAT / BUY</button>
        </div>
      </div>
    </div>`}).join('');
};

// Initialize marketplace event listeners
document.addEventListener('DOMContentLoaded', function() {
  const categorySelect = document.getElementById('marketCategory');
  if (categorySelect) {
    categorySelect.addEventListener('change', renderMarketplace);
  }
});