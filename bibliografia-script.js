// Física Know How — cópia das referências bibliográficas.
'use strict';
if (navigator.clipboard && window.isSecureContext) {
    document.querySelectorAll('.copiar-referencia').forEach((botao) => {
        const painel = botao.closest('.referencia-conteudo');
        const referencia = painel.querySelector('.texto-referencia');
        const status = painel.querySelector('.status-copia');
        botao.hidden = false;
        botao.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(referencia.textContent.trim());
                status.textContent = 'Referência copiada.';
            } catch {
                status.textContent = 'Não foi possível copiar automaticamente. Selecione e copie o texto manualmente.';
            }
        });
    });
}
