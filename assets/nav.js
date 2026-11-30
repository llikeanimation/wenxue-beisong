(function () {
  "use strict";
  var pages = [
    { href: "index.html", label: "先秦" },
    { href: "02-qinhan.html", label: "秦汉魏晋" },
    { href: "03-suitang.html", label: "隋唐" },
    { href: "04-song.html", label: "宋" },
    { href: "05-yuanmingqing.html", label: "元明清" },
    { href: "06-xiandangdai.html", label: "现当代" },
    { href: "07-wenhua.html", label: "文化常识" },
    { href: "08-waiguo.html", label: "外国" }
  ];
  var nav = document.getElementById("board-nav");
  if (!nav) return;
  var current = location.pathname.split("/").pop() || "index.html";
  nav.innerHTML = pages.map(function (p) {
    return '<a href="' + p.href + '"' + (p.href === current ? ' class="active"' : '') + '>' + p.label + '</a>';
  }).join("");
})();
