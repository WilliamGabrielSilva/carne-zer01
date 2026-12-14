/* =========================================================
   MANIFESTO DO APP INSTALÁVEL (PWA) DO PORTAL
   Devolve o manifesto já com o endereço inicial levando o
   código do cliente. Assim, o app instalado abre direto nas
   compras do cliente, inclusive no iPhone (onde o app instalado
   não enxerga os dados guardados pelo Safari).
   Não acessa o banco e não usa segredos: só repete o código
   recebido, depois de validar o formato.
========================================================= */

const CODIGO_VALIDO = /^[A-Za-z0-9_-]{32,128}$/;
const BASE = "/portal/";

module.exports = (req, res) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
        res.setHeader("Allow", "GET, HEAD");
        return res.status(405).end();
    }

    const codigo = String((req.query && req.query.c) || "");
    const inicio = CODIGO_VALIDO.test(codigo) ? BASE + "?c=" + codigo : BASE;

    const manifesto = {
        id: BASE,
        name: "ZER01 · Minhas compras",
        short_name: "ZER01",
        description: "Acompanhe suas compras, pagamentos e contas a pagar na ZER01.",
        lang: "pt-BR",
        start_url: inicio,
        scope: BASE,
        display: "standalone",
        orientation: "portrait",
        background_color: "#0B0D10",
        theme_color: "#0B0D10",
        icons: [
            { src: BASE + "icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
            { src: BASE + "icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
            { src: BASE + "icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
        ]
    };

    res.setHeader("Content-Type", "application/manifest+json; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Robots-Tag", "noindex");
    res.status(200).send(JSON.stringify(manifesto));
};
