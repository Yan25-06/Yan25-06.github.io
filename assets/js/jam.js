---
---
/*
 * JAMstack — đây là chữ "J" (JavaScript) và chữ "A" (APIs).
 *
 * Toàn bộ HTML của trang này do Jekyll build SẴN lúc deploy (chữ "M" — Markup).
 * Các con số bên dưới KHÔNG có trong HTML đó: chúng do file JS này chạy trên
 * trình duyệt của người dùng, gọi GitHub REST API lúc chạy rồi ghi vào trang.
 */
(function () {
  var REPO = '{{ site.github_repo }}';   // Jekyll thay giá trị này lúc build, lấy từ _config.yml
  var API = 'https://api.github.com/repos/' + REPO;

  function put(id, text) {
    var el = document.getElementById(id);
    if (el) { el.textContent = text; }
  }

  var t0 = performance.now();

  // A — gọi API lấy metadata repo (không có server nào của mình tham gia)
  fetch(API)
    .then(function (r) {
      if (!r.ok) { throw new Error('HTTP ' + r.status); }
      return r.json();
    })
    .then(function (repo) {
      var ms = Math.round(performance.now() - t0);
      put('jam-repo', repo.full_name);
      put('jam-updated', new Date(repo.pushed_at).toLocaleString('vi-VN'));
      put('jam-latency', ms + ' ms');
    })
    .catch(function (e) {
      put('jam-repo', 'không gọi được API (' + e.message + ')');
      put('jam-updated', '—');
      put('jam-latency', '—');
    });

  // A — gọi API thứ hai: đếm số commit đã đẩy lên
  fetch(API + '/commits?per_page=100')
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(function (list) { put('jam-commits', String(list.length)); })
    .catch(function () { put('jam-commits', '—'); });

  // J — phần động thuần client, không cần API: đồng hồ chạy trên trang tĩnh
  setInterval(function () {
    put('jam-clock', new Date().toLocaleTimeString('vi-VN'));
  }, 1000);
})();
