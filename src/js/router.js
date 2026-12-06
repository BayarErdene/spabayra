// Hash дээр суурилсан router.
// window.location.hash -> URL-ийн #-ээс хойших хэсэг (жишээ: index.html#/search -> #/search)
export function initRouter(routes) {
  function renderRoute() {
    // Hash байхгүй бол #/overview-г default болгоно
    const hash = window.location.hash || "#/overview";
    const page = routes[hash];

    if (page) {
      page();
    } else {
      const notFound = routes["#/404"];
      if (notFound) notFound();
    }
    highlightActiveLink(hash);
  }

  // Идэвхтэй цэсийг тодруулах (өөрийн нэмсэн хэсэг)
  function highlightActiveLink(hash) {
    document.querySelectorAll("#topNavbar .navbar-item[href^='#/']").forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === hash);
    });
  }

  // Хуудас анх ачаалагдахад ажиллана
  window.addEventListener("load", renderRoute);
  // URL-ийн # хэсэг өөрчлөгдөх бүрд дахин ажиллана
  window.addEventListener("hashchange", renderRoute);
}
