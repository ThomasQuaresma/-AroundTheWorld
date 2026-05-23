document.addEventListener('DOMContentLoaded', () => {
    // Aplica a classe que faz a página aparecer suavemente ao carregar
    document.body.classList.add('loaded');

    // Seleciona todos os links da página
    const links = document.querySelectorAll('a');
    
    links.forEach(link => {
        link.addEventListener('click', function(event) {
            const destino = this.href;
            
            // Ignora links vazios ou âncoras na mesma página (como href="#")
            if (!destino || destino.includes('#')) return;
            
            // Verifica se o link pertence ao próprio site para não travar links externos
            if (this.host === window.location.host) {
                event.preventDefault(); // Impede o navegador de pular de página imediatamente
                
                document.body.classList.remove('loaded');
                document.body.classList.add('fade-out');
                
                // Aguarda 400ms (tempo exato da transição no CSS) antes de mudar a URL
                setTimeout(() => {
                    window.location.href = destino;
                }, 400);
            }
        });
    });
});