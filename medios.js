// Conecta los espacios de audio y video de los casos (Beer Station y Parábola del infierno).
(function () {
  var PLAY = 'M8 5l12 7-12 7z', PAUSE = 'M7 5h4v14H7zM13 5h4v14h-4z';
  var audio = null;
  function stopAudio() { if (audio && !audio.paused) audio.pause(); }
  function wire() {
    var btn = document.querySelector('button[aria-label="Escuchar el himno"]');
    if (btn && !btn.dataset.w) {
      btn.dataset.w = '1';
      var path = btn.querySelector('path');
      var set = function (p) { if (path) path.setAttribute('d', p ? PAUSE : PLAY); };
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        if (!audio) {
          audio = new Audio('audio/pura-pasion.mp3');
          audio.addEventListener('ended', function () { set(false); });
          audio.addEventListener('pause', function () { set(false); });
          audio.addEventListener('play', function () { set(true); });
        }
        if (audio.paused) {
          document.querySelectorAll('video').forEach(function (v) { v.pause(); });
          audio.play();
        } else { audio.pause(); }
      });
    }
    var img = document.querySelector('img[src*="video_frame"]');
    if (img && !img.dataset.w) {
      img.dataset.w = '1';
      var card = img.parentElement;
      card.style.cursor = 'pointer';
      card.addEventListener('click', function () {
        if (card.querySelector('video')) return;
        stopAudio();
        var ar = (img.naturalWidth && img.naturalHeight) ? img.naturalWidth + '/' + img.naturalHeight : '9/16';
        card.innerHTML = '<video controls autoplay playsinline src="video/beer-station.mp4" poster="img/video_frame.jpg" style="display:block;width:100%;aspect-ratio:' + ar + ';object-fit:cover;box-sizing:border-box;border:1.5px solid #1B1F24;background:#000"></video>';
        card.style.cursor = 'auto';
      });
    }
    document.querySelectorAll('.hatch').forEach(function (h) {
      if (h.dataset.w || h.textContent.indexOf('Video de reseña') !== 0) return;
      h.dataset.w = '1';
      var v = document.createElement('video');
      v.controls = true; v.playsInline = true; v.preload = 'none';
      v.poster = 'video/parabola_poster.jpg'; v.src = 'video/parabola.mp4';
      v.style.cssText = 'display:block;width:100%;aspect-ratio:9/16;object-fit:cover;background:#000';
      v.addEventListener('play', stopAudio);
      h.replaceWith(v);
    });
  }
  var n = 0, t = setInterval(function () { wire(); if (++n > 60) clearInterval(t); }, 250);
  document.addEventListener('DOMContentLoaded', wire);
})();
