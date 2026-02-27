document.addEventListener('DOMContentLoaded', () => {
    // --- CONFIGURAÇÃO DE DADOS ---
    const fotosPet = [
        "https://images.dog.ceo/breeds/retriever-golden/n02099601_3004.jpg",
        "https://images.dog.ceo/breeds/poodle-standard/n02113799_2280.jpg",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2DB9O2ltVq4dxQovZOlOHGKtn_hOR2lcClg&s",
        "https://dogsvictoria.org.au/media/1003/buying-a-dog.jpg",
        "https://images.dog.ceo/breeds/labrador/n02099712_3503.jpg",
        "https://cdn.pixabay.com/photo/2015/11/17/13/13/puppy-1047521_1280.jpg"
    ];

    // --- LÓGICA DA GALERIA ---
    const btnGaleria = document.getElementById('btn-galeria');
    const containerGaleria = document.getElementById('imagens-galeria');

    if (btnGaleria) {
        btnGaleria.addEventListener('click', () => {
            containerGaleria.innerHTML = ''; 
            fotosPet.forEach(url => {
                const img = document.createElement('img');
                img.src = url;
                img.alt = "Cachorro fofo";
                containerGaleria.appendChild(img);
            });
            btnGaleria.style.display = 'none'; 
        });
    }

    // --- LÓGICA DE PESQUISA E LIMPAR ---
    const inputBusca = document.getElementById('inputRaca'); // ID correto do seu HTML
    const btnLimpar = document.getElementById('btn-limpar');
    const linhasTabela = document.querySelectorAll('table tbody tr');

    if (inputBusca) {
        inputBusca.addEventListener('input', () => {
            const filtro = inputBusca.value.toLowerCase().trim();
            
            linhasTabela.forEach(linha => {
                const textoLinha = linha.textContent.toLowerCase();
                if (textoLinha.includes(filtro)) {
                    linha.style.display = "";
                } else {
                    linha.style.display = "none";
                }
            });
        });
    }

    // Código para o botão Limpar funcionar
    if (btnLimpar) {
        btnLimpar.addEventListener('click', () => {
            inputBusca.value = ""; // Limpa o texto digitado
            linhasTabela.forEach(linha => linha.style.display = ""); // Mostra todas as linhas
            inputBusca.focus(); // Devolve o cursor para o campo
        });
    }
});
