/* Omdirigeringar för gamla adresser (från WordPress-tiden och korta adresser).
   Laddas bara av 404.html. GitHub Pages kan inte göra omdirigeringar på servern,
   så de görs här när en sida inte finns. Samma regler som i _redirects. */
(function () {
  var p = location.pathname.toLowerCase();

  var exakt = {
    "/kontakta-oss": "/kontakt",
    "/maklarinfo": "/maklare", "/maklarinformation": "/maklare",
    "/arsredovisning": "/ekonomi", "/arsredovisningar": "/ekonomi",
    "/foreningsstamma": "/stamma", "/arsstamma": "/stamma", "/motion": "/stamma", "/motioner": "/stamma",
    "/overnattningslagenhet": "/overnattning", "/gastlagenhet": "/overnattning", "/gastrum": "/overnattning",
    "/faq": "/vanliga-fragor", "/fragor": "/vanliga-fragor", "/fragor-och-svar": "/vanliga-fragor",
    "/en": "/english", "/engelska": "/english", "/in-english": "/english",
    "/feed": "/nyheter", "/comments/feed": "/nyheter",
    "/wp-admin": "/", "/wp-login.php": "/", "/wp-json": "/", "/xmlrpc.php": "/",
    "/2026/03/12/varen-nalkas-och-lite-nyheter-pa-hemsidan": "/nyheter#varen-nalkas-2026",
    "/2024/12/18/information-gallande-element-och-tatningslister": "/nyheter#element-och-tatningslister",
    "/2024/09/26/nu-finns-det-blanketter-att-hamta-direkt-fran-var-hemsida": "/nyheter#blanketter-pa-hemsidan",
    "/2024/09/06/hemsidan-uppdateras-for-fullt": "/nyheter#hemsidan-uppdateras",
    "/2024/08/26/kameraovervakning-i-kallarforrad": "/nyheter#kameraovervakning-kallarforrad",
    "/2024/02/18/inlagg1": "/nyheter#valkommen"
  };

  var utan = p.length > 1 ? p.replace(/\/+$/, "") : p;
  var mal = exakt[utan];
  var m;

  if (!mal) {
    if (/^\/(wp-admin|wp-json)\//.test(p)) mal = "/";
    else if (/^\/(category|tag|author)\//.test(p)) mal = "/nyheter";
    else if (/^\/20(19|2\d)(\/|$)/.test(p)) mal = "/nyheter";
    else if ((m = p.match(/^\/wp-content\/uploads\/\d{4}\/\d{2}\/([^\/]+\.pdf)$/))) mal = "/dokument/" + location.pathname.split("/").pop();
    else if (utan !== p) mal = utan; // /sida/ -> /sida
  }

  if (mal && mal !== location.pathname) location.replace(mal);
})();
