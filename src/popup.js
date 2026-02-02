// LinkedIn Image Hider - Popup Script

document.addEventListener('DOMContentLoaded', function() {
  const toggle = document.getElementById('hideToggle');
  const status = document.getElementById('status');

  // Load saved state
  chrome.storage.sync.get(['hideImages'], function(result) {
    const hideImages = result.hideImages !== false; // Default to true
    toggle.checked = hideImages;
    updateStatus(hideImages);
  });

  // Handle toggle changes
  toggle.addEventListener('change', function() {
    const hideImages = toggle.checked;

    chrome.storage.sync.set({ hideImages: hideImages }, function() {
      updateStatus(hideImages);
    });
  });

  function updateStatus(hidden) {
    if (hidden) {
      status.textContent = 'Images are hidden';
      status.classList.add('active');
    } else {
      status.textContent = 'Images are visible';
      status.classList.remove('active');
    }
  }
});
