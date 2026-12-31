// Mobile nav toggle
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
  }

  // Bio-style tabs (used on bio.html)
  var tabButtons = document.querySelectorAll('.tab-btn');
  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-tab');
      document.querySelectorAll('.tab-btn').forEach(function (b) {
        b.classList.remove('active');
      });
      document.querySelectorAll('.tab-panel').forEach(function (p) {
        p.classList.remove('active');
      });
      btn.classList.add('active');
      document.getElementById(target).classList.add('active');
    });
  });

  // RGB channel-filter viewer (used on seneca-village.html)
  document.querySelectorAll('.channel-viewer').forEach(function (viewer) {
    var img = viewer.querySelector('.channel-img');
    var buttons = viewer.querySelectorAll('.channel-btn');
    if (!img || !buttons.length) return;
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var channel = btn.getAttribute('data-channel');
        var src = img.getAttribute('data-src-' + channel);
        if (!src) return;
        img.src = src;
        buttons.forEach(function (b) {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      });
    });
  });
});
