
// Física Know How — carregamento dos players sob demanda.
"use strict";

document.querySelectorAll(".capa-video[data-video-id]").forEach((capa) => {
    const id = capa.dataset.videoId;

    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;

    capa.setAttribute("role", "button");

    capa.addEventListener("keydown", (evento) => {
        if (evento.key === " ") {
            evento.preventDefault();
            capa.click();
        }
    });

    capa.addEventListener("click", (evento) => {
        if (evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;

        evento.preventDefault();

        const player = document.createElement("iframe");

        player.title = capa.getAttribute("aria-label");
        player.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
        player.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share";
        player.allowFullscreen = true;
        player.referrerPolicy = "strict-origin-when-cross-origin";

        capa.replaceWith(player);
        player.focus();
    });
});
