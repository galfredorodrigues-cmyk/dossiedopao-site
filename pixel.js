// Meta Pixel do Dossiê do Pão: "Dossiê 2" (portfólio HER POV, conta de anúncios LOJA MAGIC WOLF).
// Compras NÃO são disparadas aqui: quem registra Purchase é a Cakto (Produto › Configurar Pixel), com o mesmo ID.
var PAO_PIXEL_ID = "2350195559105001";

(function () {
  // Aviso de cookies (LGPD): aparece uma vez por navegador.
  try {
    if (!localStorage.getItem("pao-cookies")) {
      var aviso = document.createElement("div");
      aviso.setAttribute("role", "region");
      aviso.setAttribute("aria-label", "Aviso de cookies");
      // fino, no pé da tela; some no Ok ou quando a pessoa rola (aí a barra de leitura ocupa o pé)
      aviso.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:50;max-width:560px;margin:0 auto;background:#1B140Fee;color:#F5EEE4;border:1px solid rgba(255,214,150,.2);border-radius:10px;padding:6px 6px 6px 12px;font:12.5px/1.3 Nunito,system-ui,sans-serif;display:flex;gap:10px;align-items:center";
      aviso.innerHTML = '<span style="flex:1">Usamos cookies e o pixel da Meta para medir visitas.</span><button type="button" style="background:#FFC93C;color:#111;border:0;border-radius:7px;padding:6px 12px;font-weight:900;cursor:pointer">Ok</button>';
      var fecha = function () { try { localStorage.setItem("pao-cookies", "1"); } catch (e) {} aviso.remove(); removeEventListener("scroll", rolou); };
      var rolou = function () { if (scrollY > 400) fecha(); };
      aviso.querySelector("button").onclick = fecha;
      addEventListener("scroll", rolou, { passive: true });
      document.body.appendChild(aviso);
    }
  } catch (e) {}
  // código base oficial da Meta (fbevents.js)
  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

  fbq("init", PAO_PIXEL_ID);
  fbq("track", "PageView");

  // Cada página diz o que é em <body data-pixel="vendas|upsell|downsell">.
  var info = {
    vendas: { content_name: "Dossiê do Pão", value: 14.90 },
    upsell: { content_name: "Padaria Que Vende (upsell)", value: 37 },
    downsell: { content_name: "Fichas de Venda (downsell)", value: 19.90 }
  }[document.body.getAttribute("data-pixel")];
  if (info) fbq("track", "ViewContent", { content_name: info.content_name, value: info.value, currency: "BRL" });

  // Clique em qualquer botão que leva ao checkout da Cakto = InitiateCheckout.
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href*="pay.cakto.com.br"]');
    if (a && info) fbq("track", "InitiateCheckout", { content_name: info.content_name, value: info.value, currency: "BRL" });
  });
})();
