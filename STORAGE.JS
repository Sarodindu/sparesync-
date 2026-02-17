// Local storage utilities
window.loadListings = function() {
  const stored = localStorage.getItem('marketListings');
  return stored ? JSON.parse(stored) : [];
};

window.saveListings = function(listings) {
  localStorage.setItem('marketListings', JSON.stringify(listings));
};

window.selectedImages = [];