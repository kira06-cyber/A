// Attempt autoplay (some browsers block it until interaction)
window.addEventListener("load", () => {
  const music = document.getElementById("bg-music");

  // Try autoplay
  const playPromise = music.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      // If blocked, wait for user interaction
      document.body.addEventListener("click", () => {
        music.play();
      }, { once: true });
    });
  }
});
