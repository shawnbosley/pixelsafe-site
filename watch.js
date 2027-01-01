// The button "Watch the video" on a page opens the video under it (a details element, so it opens without this file too).
// This file starts the video when it is opened and stops it, picture and sound, when it is closed.
document.querySelectorAll('.watch').forEach(function (box) {
  var video = box.querySelector('video');
  // In the click itself, not after it: some browsers let a video start with sound only from the press of a button.
  box.querySelector('summary').addEventListener('click', function () {
    // Refused by the browser: nothing is lost, the player's own play button is there.
    if (!box.open) video.play().catch(function () {});
  });
  box.addEventListener('toggle', function () {
    if (box.open) box.scrollIntoView({ block: 'nearest' });
    else video.pause();
  });
});

// One video at a time: when one starts, the others on the page stop where they are.
// "play" does not bubble, so it is caught on its way down (the last argument, true).
document.addEventListener('play', function (e) {
  document.querySelectorAll('video').forEach(function (video) {
    if (video !== e.target) video.pause();
  });
}, true);
