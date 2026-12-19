(function() {
  'use strict';

  const CHECK_INTERVAL = 100;
  const VIDEO_SELECTOR = "video.video-stream.html5-main-video";
  const PLAYER_ID = "movie_player";

  function log(msg) {
    console.log(`[YT 控制] ${msg}`);
  }

  function isYouTubeAdPlaying() {
    const player = document.getElementById("movie_player");
    return player && (player.classList.contains("ad-showing") || player.classList.contains("ad-interrupting"));
  }

  function speedUpAd() {
    const adVideo = document.querySelector(VIDEO_SELECTOR);
    if (!adVideo) return;

    if (isYouTubeAdPlaying()) {
      adVideo.muted = true;

      if (adVideo.currentTime >= 0.5) {
            // adVideo.currentTime = adVideo.duration - 1;
            if (isFinite(adVideo.duration)) {
                adVideo.playbackRate = Math.max(1.5, Math.min(adVideo.duration / 6, 16));
            }
      }      
    }
    clickSkipButton(adVideo);
}
function clickSkipButton(videoPlayer) {
    Array.from(document.querySelectorAll('button')).filter(button =>
        button.id.includes('skip-button')
    ).forEach((button) => {
        const rect = button.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        if (x && y && x > 0 && y > 0) {
            chrome.runtime.sendMessage({command: "skipAd", x, y});
        }
    });
}
  function waitForVideoAndStart() {
    const adVideo = document.querySelector(VIDEO_SELECTOR);
    if (!adVideo) {
      log("影片尚未載入，稍後重試");
      setTimeout(waitForVideoAndStart, 100);
      return;
    }

    log("✓ 找到影片元素，開始監控廣告狀態");
    setInterval(speedUpAd, CHECK_INTERVAL);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', waitForVideoAndStart);
  } else {
    waitForVideoAndStart();
  }
})();