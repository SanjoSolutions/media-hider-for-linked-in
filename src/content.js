// LinkedIn Image Hider - Content Script

(function() {
  'use strict';

  // Apply class as early as possible
  function applyClass(hide) {
    if (hide) {
      document.documentElement.classList.add('linkedin-images-hidden');
      if (document.body) {
        document.body.classList.add('linkedin-images-hidden');
      }
    } else {
      document.documentElement.classList.remove('linkedin-images-hidden');
      if (document.body) {
        document.body.classList.remove('linkedin-images-hidden');
      }
    }
  }

  // Get saved state and apply immediately
  chrome.storage.sync.get(['hideImages'], function(result) {
    const hideImages = result.hideImages !== false; // Default to true
    applyClass(hideImages);

    // Re-apply when body becomes available
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', function() {
        applyClass(hideImages);
      });
    }
  });

  // Listen for changes from popup
  chrome.storage.onChanged.addListener(function(changes) {
    if (changes.hideImages) {
      applyClass(changes.hideImages.newValue);
    }
  });
})();
