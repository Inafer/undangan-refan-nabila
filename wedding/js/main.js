/* ============================================================
   WEDDING INVITATION — Refan & Nabila
   main.js
   ============================================================ */

/* ── CURSOR ── */
(function initCursor() {
  var dot  = document.querySelector('.cursor');
  var ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;
  var mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', function(e) {
    mx = e.clientX; my = e.clientY;
    dot.style.left  = mx + 'px';
    dot.style.top   = my + 'px';
  });

  (function animRing() {
    rx += (mx - rx) * .12;
    ry += (my - ry) * .12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animRing);
  })();

  document.querySelectorAll('a, button, .gallery-item, .map-btn, .send-btn').forEach(function(el) {
    el.addEventListener('mouseenter', function() {
      dot.style.width  = '6px';
      dot.style.height = '6px';
      ring.style.width  = '52px';
      ring.style.height = '52px';
    });
    el.addEventListener('mouseleave', function() {
      dot.style.width  = '10px';
      dot.style.height = '10px';
      ring.style.width  = '36px';
      ring.style.height = '36px';
    });
  });
})();

/* ── PARTICLES ── */
(function initParticles() {
  var container = document.getElementById('particles');
  if (!container) return;
  for (var i = 0; i < 40; i++) {
    var el   = document.createElement('div');
    el.className = 'particle';
    var size  = Math.random() < .3 ? 2 : 1;
    var left  = Math.random() * 100;
    var dur   = 9 + Math.random() * 13;
    var delay = Math.random() * 18;
    var drift = (Math.random() - .5) * 120 + 'px';
    el.style.cssText = [
      'left:' + left + '%',
      '--drift:' + drift,
      'animation-duration:' + dur + 's',
      'animation-delay:' + delay + 's',
      'width:' + size + 'px',
      'height:' + size + 'px'
    ].join(';');
    container.appendChild(el);
  }
})();

/* ── OPEN INVITATION ── */
function openInvitation(btn) {
  btn.classList.add('clicked');
  setTimeout(function() {
    document.getElementById('cover').classList.add('hidden');
    initReveal();
    startMusic();
  }, 700);
}

/* ── SCROLL REVEAL ── */
function initReveal() {
  var els = document.querySelectorAll('.reveal');
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: .14 });
  els.forEach(function(el) { obs.observe(el); });
}

/* ── COUNTDOWN ── */
var weddingTarget = new Date('2029-10-14T08:00:00');

function updateCountdown() {
  var now  = new Date();
  var diff = weddingTarget - now;
  if (diff <= 0) {
    ['days','hours','mins','secs'].forEach(function(k) {
      document.getElementById('cd-' + k).textContent = '00';
    });
    return;
  }
  var d = Math.floor(diff / 864e5);
  var h = Math.floor((diff % 864e5) / 36e5);
  var m = Math.floor((diff % 36e5) / 6e4);
  var s = Math.floor((diff % 6e4) / 1e3);

  function setVal(id, val) {
    var el  = document.getElementById('cd-' + id);
    var str = String(val).padStart(2, '0');
    if (el && el.textContent !== str) {
      el.textContent = str;
      el.classList.remove('flip');
      void el.offsetWidth;
      el.classList.add('flip');
    }
  }
  setVal('days', d);
  setVal('hours', h);
  setVal('mins', m);
  setVal('secs', s);
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* ── GALLERY — load photos from assets/photos ── */
/*
  Tambahkan nama file foto Anda di array ini.
  Format yang didukung: jpg, jpeg, png, webp
  Letakkan file di dalam folder: assets/photos/
*/
var photoFiles = [
  /* 'foto1.jpg', */
  /* 'foto2.jpg', */
  /* 'foto3.jpg', */
  /* 'foto4.jpg', */
  /* 'foto5.jpg', */
  /* 'foto6.jpg', */
  /* 'foto7.jpg', */
];

(function loadGallery() {
  var items = document.querySelectorAll('.gallery-item');
  items.forEach(function(item, i) {
    if (photoFiles[i]) {
      var img = document.createElement('img');
      img.src = 'assets/photos/' + photoFiles[i];
      img.alt = 'Foto ' + (i + 1);
      img.loading = 'lazy';
      item.querySelector('.gallery-placeholder').style.display = 'none';
      item.insertBefore(img, item.querySelector('.gallery-overlay'));
    }
  });
})();

/* ── LIGHTBOX ── */
(function initLightbox() {
  var lb    = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightboxImg');
  if (!lb) return;

  document.querySelectorAll('.gallery-item').forEach(function(item, i) {
    item.addEventListener('click', function() {
      var img = item.querySelector('img');
      if (!img) return;
      lbImg.src = img.src;
      lb.classList.add('open');
    });
  });

  document.getElementById('lightboxClose').addEventListener('click', function() {
    lb.classList.remove('open');
  });
  lb.addEventListener('click', function(e) {
    if (e.target === lb) lb.classList.remove('open');
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') lb.classList.remove('open');
  });
})();

/* ── MUSIC PLAYER ── */
var audio     = null;
var isPlaying = false;
var notes     = ['♩','♪','♫','♬'];

function startMusic() {
  if (!audio) return;
  audio.volume = .4;
  audio.play().then(function() {
    isPlaying = true;
    updateMusicBtn();
    spawnNotes();
  }).catch(function() {});
}

function toggleMusic() {
  if (!audio) return;
  if (isPlaying) {
    audio.pause();
    isPlaying = false;
  } else {
    audio.play();
    isPlaying = true;
    spawnNotes();
  }
  updateMusicBtn();
}

function updateMusicBtn() {
  var playIcon  = document.getElementById('iconPlay');
  var pauseIcon = document.getElementById('iconPause');
  if (!playIcon || !pauseIcon) return;
  playIcon.style.display  = isPlaying ? 'none' : 'block';
  pauseIcon.style.display = isPlaying ? 'block' : 'none';
}

function spawnNotes() {
  if (!isPlaying) return;
  var btn  = document.getElementById('musicBtn');
  var rect = btn.getBoundingClientRect();
  var note = document.createElement('div');
  note.className   = 'music-note';
  note.textContent = notes[Math.floor(Math.random() * notes.length)];
  note.style.left  = (rect.left + Math.random() * 20 - 10) + 'px';
  note.style.top   = (rect.top  - 10) + 'px';
  document.body.appendChild(note);
  setTimeout(function() { note.remove(); }, 2200);
  setTimeout(spawnNotes, 1800 + Math.random() * 1200);
}

window.addEventListener('load', function() {
  var src = 'assets/music/background.mp3';
  audio = new Audio(src);
  audio.loop = true;
  audio.volume = .4;
  /* Audio starts after user clicks "Buka Undangan" */
});

/* ── RSVP ── */
var WA_NUMBER   = '628992029363';
var EMAIL_ADDR  = 'refanudin2106@gmail.com';

document.getElementById('hadirSelect') &&
document.getElementById('hadirSelect').addEventListener('change', function() {
  var grp = document.getElementById('tambahanGroup');
  if (grp) grp.style.display = this.value === 'hadir' ? 'block' : 'none';
});

function getFormData() {
  var nama   = (document.getElementById('namaInput')  || {}).value.trim();
  var hp     = (document.getElementById('hpInput')    || {}).value.trim();
  var hadir  = (document.getElementById('hadirSelect')|| {}).value;
  var jumlah = (document.getElementById('tambahanInput')|| {}).value;
  var doa    = (document.getElementById('doaInput')   || {}).value.trim();
  return { nama, hp, hadir, jumlah, doa };
}

function validateForm(d) {
  if (!d.nama)  { alert('Mohon isi nama Anda.');return false; }
  if (!d.hadir) { alert('Mohon pilih konfirmasi kehadiran.');return false; }
  return true;
}

function buildMessage(d) {
  var statusMap = { hadir:'✅ Insya Allah Hadir', tidak:'❌ Tidak Dapat Hadir', mungkin:'❓ Belum Dapat Dipastikan' };
  var lines = [
    '🤍 *Konfirmasi Kehadiran — Pernikahan Refan & Nabila*',
    '',
    '*Nama:* ' + d.nama,
    d.hp ? '*No HP:* ' + d.hp : '',
    '*Kehadiran:* ' + (statusMap[d.hadir] || d.hadir),
    d.hadir === 'hadir' && d.jumlah ? '*Jumlah Tamu:* ' + d.jumlah + ' orang' : '',
    d.doa ? '*Ucapan:* ' + d.doa : '',
  ].filter(Boolean).join('\n');
  return lines;
}

function sendWhatsApp() {
  var d = getFormData();
  if (!validateForm(d)) return;
  var msg = buildMessage(d);
  var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
  window.open(url, '_blank');
  showSuccess(d.nama, d.hadir);
}

function sendEmail() {
  var d = getFormData();
  if (!validateForm(d)) return;
  var subject = 'Konfirmasi Kehadiran - ' + d.nama + ' | Pernikahan Refan & Nabila';
  var body    = buildMessage(d).replace(/\*/g, '');
  var url = 'mailto:' + EMAIL_ADDR
    + '?subject=' + encodeURIComponent(subject)
    + '&body='    + encodeURIComponent(body);
  window.location.href = url;
  showSuccess(d.nama, d.hadir);
}

function showSuccess(nama, hadir) {
  var msgMap = {
    hadir:   'Jazakallah khair, ' + nama + '! Kami sangat menantikan kehadiran Anda. 🤍',
    tidak:   'Terima kasih, ' + nama + '. Doa kami selalu menyertai Anda.',
    mungkin: 'Terima kasih, ' + nama + '. Semoga Anda dapat hadir bersama kami.'
  };
  var form = document.getElementById('rsvpForm');
  var sm   = document.getElementById('successMsg');
  var st   = document.getElementById('successText');
  if (form) form.style.display = 'none';
  if (st)   st.textContent = msgMap[hadir] || 'Terima kasih!';
  if (sm)   sm.classList.add('show');
}
