// Conecta audio y video de los casos (Beer Station y Parábola del infierno). Delegación en el documento, sirve aunque el contenido llegue tarde.
(function () {
  var PLAY = 'M8 5l12 7-12 7z', PAUSE = 'M7 5h4v14H7zM13 5h4v14h-4z';
  var audio = null, btnEl = null;
  function setIcon(p) { var b = btnEl || document.querySelector('button[aria-label="Escuchar el himno"]'); var path = b && b.querySelector('path'); if (path) path.setAttribute('d', p ? PAUSE : PLAY); }
  function stopAudio() { if (audio && !audio.paused) audio.pause(); }
  function toggleAudio(btn) {
    btnEl = btn;
    if (!audio) {
      audio = new Audio();
      audio.preload = 'auto';
      audio.src = 'audio/pura-pasion.mp3';
      audio.addEventListener('ended', function () { setIcon(false); });
      audio.addEventListener('pause', function () { setIcon(false); });
      audio.addEventListener('play', function () { setIcon(true); });
    }
    if (audio.paused) {
      document.querySelectorAll('video').forEach(function (v) { v.pause(); });
      var p = audio.play(); if (p && p.catch) p.catch(function () { setIcon(false); });
    } else { audio.pause(); }
  }
  function openVideo(img) {
    var card = img.parentElement;
    if (!card || card.querySelector('video')) return;
    stopAudio();
    var ar = (img.naturalWidth && img.naturalHeight) ? img.naturalWidth + '/' + img.naturalHeight : '9/16';
    card.innerHTML = '<video controls autoplay playsinline webkit-playsinline preload="auto" src="video/beer-station.mp4" poster="img/video_frame.jpg" style="display:block;width:100%;aspect-ratio:' + ar + ';object-fit:cover;box-sizing:border-box;border:1.5px solid #1B1F24;background:#000"></video>';
    card.style.cursor = 'auto';
    var v = card.querySelector('video'); v.addEventListener('play', stopAudio);
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest) return;
    var btn = t.closest('button[aria-label="Escuchar el himno"]');
    if (btn) { e.preventDefault(); e.stopPropagation(); toggleAudio(btn); return; }
    var img = t.closest('img[src*="video_frame"]');
    if (!img) { var a = t; for (var k = 0; a && a !== document.body && k < 6; k++, a = a.parentElement) { var im = a.querySelector && a.querySelector('img[src*="video_frame"]'); if (im) { img = im; break; } } }
    if (img) { e.preventDefault(); openVideo(img); }
  }, true);
  function wire() {
    var im = document.querySelector('img[src*="video_frame"]');
    if (im && im.parentElement && !im.parentElement.querySelector('video')) im.parentElement.style.cursor = 'pointer';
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
  var n = 0, t = setInterval(function () { wire(); if (++n > 120) clearInterval(t); }, 250);
  document.addEventListener('DOMContentLoaded', wire);
})();
