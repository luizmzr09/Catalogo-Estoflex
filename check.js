

        // TEMA CLARO E ESCURO

        const themeButton = document.getElementById("theme-toggle");

        function aplicarTema(tema) {

            document.documentElement.setAttribute("data-theme", tema);

            const escuro = tema === "dark";

            themeButton.textContent = escuro
                ? "☀️ Claro"
                : "🌙 Escuro";

            themeButton.setAttribute("aria-pressed", String(escuro));

            themeButton.setAttribute(
                "aria-label",
                escuro ? "Ativar tema claro" : "Ativar tema escuro"
            );

            document.querySelector('meta[name="theme-color"]')
                .setAttribute("content", escuro ? "#172327" : "#075963");

            try {
                localStorage.setItem("estoflex-tema", tema);
            } catch (erro) {
                // O site continua funcionando sem armazenamento local.
            }
        }

        let temaInicial = "light";

        try {
            temaInicial = localStorage.getItem("estoflex-tema") || "light";
        } catch (erro) {
            temaInicial = "light";
        }

        aplicarTema(temaInicial);

        themeButton.addEventListener("click", () => {

            const temaAtual = document.documentElement.getAttribute("data-theme");

            aplicarTema(temaAtual === "light" ? "dark" : "light");

        });


        // CONFIGURAÇÕES DOS PRODUTOS

        const telefone = "5544984461151";

        const produtos = [
            {
                id: 1,
                nome: "Sofá 01",
                descricao: "Modelo em tom bege, com chaise lateral, assentos largos e encostos divididos em almofadas. Os braços são retos e robustos, criando um visual clássico e confortável para salas amplas.",
                imagem: "imagens/sofa-01.webp"
            },
            {
                id: 2,
                nome: "Sofá 02",
                descricao: "Sofá em tom azul-acinzentado, com três lugares, assentos profundos e encostos formados por almofadas volumosas. O tecido tem aparência mesclada e os braços largos reforçam o visual aconchegante.",
                imagem: "imagens/sofa-02.webp"
            },
            {
                id: 3,
                nome: "Sofá 03",
                descricao: "Modelo em cinza-escuro mesclado, com assentos amplos e encostos estofados em gomos. Possui braços largos e formato robusto, com aparência moderna e bastante acolchoada.",
                imagem: "imagens/sofa-03.webp"
            },
            {
                id: 4,
                nome: "Sofá 04",
                descricao: "Sofá de canto em marrom-escuro, com encosto capitonê e módulos de assento amplos. O formato em L aproveita o espaço da sala e combina com uma decoração de tons mais sóbrios.",
                imagem: "imagens/sofa-04.webp"
            },
            {
                id: 5,
                nome: "Sofá 05",
                descricao: "Modelo de canto em cinza-claro, com formato em L, assentos largos e encostos divididos em almofadas. Os braços são largos e retos, deixando o conjunto com aparência discreta e contemporânea.",
                imagem: "imagens/sofa-05.webp"
            },
            {
                id: 6,
                nome: "Sofá 06",
                descricao: "Sofá de canto em bege acinzentado, com várias almofadas no encosto e assentos espaçosos. O formato em L e os braços largos dão destaque ao conjunto, que tem aparência acolhedora.",
                imagem: "imagens/sofa-06.webp"
            },
            {
                id: 7,
                nome: "Sofá 07",
                descricao: "Conjunto de dois sofás em marrom, um de dois lugares e outro maior. Os encostos possuem almofadas com listras, criando contraste com o tecido liso dos assentos e dos braços.",
                imagem: "imagens/sofa-07.webp"
            },
            {
                id: 8,
                nome: "Sofá 08",
                descricao: "Sofá de três lugares em cinza mesclado, com encosto alto e acolchoado, assentos largos e braços retos. O acabamento texturizado cria um visual marcante e combina com ambientes modernos.",
                imagem: "imagens/sofa-08.webp"
            },
            {
                id: 9,
                nome: "Sofá 09",
                descricao: "Conjunto em tons de cinza composto por sofá e poltrona. As peças têm assentos e encostos acolchoados, braços arredondados e tecido com aparência mesclada.",
                imagem: "imagens/sofa-09.webp"
            },
            {
                id: 10,
                nome: "Sofá 10",
                descricao: "Sofá de canto em marrom, com assentos largos, encostos compostos por almofadas soltas e braços retos. O formato em L oferece uma área ampla para acomodar a família e receber visitas.",
                imagem: "imagens/sofa-10.webp"
            },
            {
                id: 11,
                nome: "Sofá 11",
                descricao: "Modelo de canto em vermelho, com vários encostos individuais e assentos amplos. A extensão lateral forma um espaço generoso para relaxar, enquanto a cor vibrante se destaca na decoração.",
                imagem: "imagens/sofa-11.webp"
            },
            {
                id: 12,
                nome: "Sofá 12",
                descricao: "Sofá de canto amplo em cinza-claro, com composição modular, assentos espaçosos e almofadas decorativas estampadas no encosto. O formato acompanha duas laterais da sala e cria uma área de convivência maior.",
                imagem: "imagens/sofa-12.webp"
            },
            {
                id: 13,
                nome: "Sofá 13",
                descricao: "Sofá em cinza-claro, com linhas retas, braços largos e dois grandes encostos acolchoados. O visual é simples e versátil, combinando facilmente com diferentes estilos de decoração.",
                imagem: "imagens/sofa-13.webp"
            },
            {
                id: 14,
                nome: "Sofá 14",
                descricao: "Conjunto de sofás em tom claro, com linhas retas, assentos amplos e braços baixos. As peças têm aparência clean e formam uma composição equilibrada para salas de estar.",
                imagem: "imagens/sofa-14.webp"
            },
            {
                id: 15,
                nome: "Sofá 15",
                descricao: "Conjunto em tons de cinza, com um sofá maior e outro menor. Os encostos combinam almofadas lisas e estampadas, enquanto os assentos largos deixam o conjunto visualmente confortável.",
                imagem: "imagens/sofa-15.webp"
            },
            {
                id: 16,
                nome: "Sofá 16",
                descricao: "Sofá de canto em tom rosa arroxeado, com formato em L, assentos amplos e encostos divididos em almofadas retangulares. O design tem linhas simples e cor que chama a atenção no ambiente.",
                imagem: "imagens/sofa-16.webp"
            },
            {
                id: 17,
                nome: "Sofá 17",
                descricao: "Modelo modular em vermelho, com assentos profundos, encostos acolchoados e extensões laterais. A composição oferece bastante espaço para sentar e permite acomodar várias pessoas.",
                imagem: "imagens/sofa-17.webp"
            },
            {
                id: 18,
                nome: "Sofá 18",
                descricao: "Sofá de canto em bege-claro, com chaise lateral, assentos profundos e encostos altos formados por almofadas volumosas. O conjunto tem aparência macia e combina com ambientes de cores neutras.",
                imagem: "imagens/sofa-18.webp"
            },
            {
                id: 19,
                nome: "Sofá 19",
                descricao: "Sofá de canto em cinza-escuro, com chaise lateral, assentos largos e encostos acolchoados em camadas. Os braços são amplos e o tecido tem textura mesclada, dando um aspecto moderno ao modelo.",
                imagem: "imagens/sofa-19.webp"
            },
            {
                id: 20,
                nome: "Sofá 20",
                descricao: "Sofá de canto em bege, com braços largos e almofadas de encosto que alternam tecido liso e listrado. O formato em L cria uma área ampla de assentos e combina com ambientes claros.",
                imagem: "imagens/sofa-20.webp"
            },
            {
                id: 21,
                nome: "Sofá 21",
                descricao: "Modelo em tom terracota, com módulos de assento profundos, encostos baixos e braços largos. A cor quente e o formato robusto dão personalidade ao ambiente.",
                imagem: "imagens/sofa-21.webp"
            },
            {
                id: 22,
                nome: "Sofá 22",
                descricao: "Sofá em cinza-claro, com assentos muito amplos e profundos, encostos acolchoados e braços largos. O desenho baixo e espaçoso valoriza o conforto e oferece bastante área para relaxar.",
                imagem: "imagens/sofa-22.webp"
            }
        ];


        // CRIAÇÃO DOS CARTÕES

        function criarProduto(produto, destaque = false) {

            const card = document.createElement("article");

            card.className = destaque
                ? "carousel-card"
                : "product-card";

            card.setAttribute("tabindex", "0");

            card.setAttribute("role", "button");

            card.setAttribute("aria-label", `Ver detalhes de ${produto.nome}`);

            const foto = produto.imagem
                ? `<img src="${produto.imagem}" alt="${produto.nome}" loading="lazy">`
                : "Foto do produto";

            card.innerHTML = `

                <div class="photo">${foto}</div>

                <div class="${destaque ? "carousel-info" : "product-info"}">

                    <h3>${produto.nome}</h3>

                    ${destaque
                        ? "<p>Confira este modelo.</p>"
                        : "<span>Ver detalhes →</span>"}

                </div>

            `;

            card.addEventListener("click", () => abrirDetalhes(produto));

            card.addEventListener("keydown", event => {

                if (event.key === "Enter" || event.key === " ") {

                    event.preventDefault();

                    abrirDetalhes(produto);

                }

            });

            return card;
        }


        // CATÁLOGO COMPLETO

        const grade = document.getElementById("product-grid");

        produtos.forEach(produto => {

            grade.appendChild(criarProduto(produto));

        });


        // SELEÇÃO ALEATÓRIA DOS 8 DESTAQUES

        function embaralhar(lista) {

            const copia = [...lista];

            for (let i = copia.length - 1; i > 0; i--) {

                const j = Math.floor(Math.random() * (i + 1));

                [copia[i], copia[j]] = [copia[j], copia[i]];

            }

            return copia;
        }

        const destaques = embaralhar(produtos).slice(0, 8);

        const carousel = document.getElementById("carousel");

        destaques.forEach(produto => {

            carousel.appendChild(criarProduto(produto, true));

        });


        // CONTROLE DO CARROSSEL

        let indice = 0;

        let temporizador;

        function quantidadeVisivel() {

            if (window.innerWidth >= 950) return 4;

            if (window.innerWidth >= 600) return 3;

            return 1;
        }

        function atualizarCarrossel() {

            const primeiro = carousel.children[0];

            if (!primeiro) return;

            const largura = primeiro.getBoundingClientRect().width;

            const gap = 16;

            carousel.style.transform =
                `translateX(-${indice * (largura + gap)}px)`;
        }

        function moverCarrossel(direcao) {

            const maximo = Math.max(
                0,
                destaques.length - quantidadeVisivel()
            );

            indice += direcao;

            if (indice > maximo) {
                indice = 0;
            }

            if (indice < 0) {
                indice = maximo;
            }

            atualizarCarrossel();

        }

        function reiniciarTemporizador() {

            clearTimeout(temporizador);

            const tempo = Math.floor(Math.random() * 3001) + 5000;

            temporizador = setTimeout(() => {

                moverCarrossel(1);

                reiniciarTemporizador();

            }, tempo);

        }

        document.getElementById("next").addEventListener("click", () => {

            moverCarrossel(1);

            reiniciarTemporizador();

        });

        document.getElementById("prev").addEventListener("click", () => {

            moverCarrossel(-1);

            reiniciarTemporizador();

        });

        window.addEventListener("resize", () => {

            indice = 0;

            atualizarCarrossel();

        });

        reiniciarTemporizador();


        // ABRIR DETALHES

        const modal = document.getElementById("detail-modal");

        let produtoAtual = null;

        function abrirDetalhes(produto) {

            produtoAtual = produto;

            document.getElementById("detail-name").textContent =
                produto.nome;

            document.getElementById("detail-description").textContent =
                produto.descricao;

            const foto = document.getElementById("detail-photo");

            foto.innerHTML = "";

            if (produto.imagem) {

                const img = document.createElement("img");

                img.src = produto.imagem;

                img.alt = `Foto de ${produto.nome}`;

                foto.appendChild(img);

                foto.onclick = () => ampliarImagem(produto.imagem);

            } else {

                foto.textContent = "Foto do produto";

                foto.onclick = null;

            }

            const mensagem =
                `Olá! Gostaria de conversar sobre o sofá ${produto.nome}.`;

            document.getElementById("product-whatsapp").href =
                `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

            modal.classList.add("active");

            document.body.style.overflow = "hidden";

            document.getElementById("close-detail").focus();

        }


        // FECHAR DETALHES

        function fecharDetalhes() {

            modal.classList.remove("active");

            if (!visualizador.classList.contains("active")) {

                document.body.style.overflow = "";

            }

            produtoAtual = null;

        }

        document.getElementById("close-detail").addEventListener(
            "click",
            fecharDetalhes
        );

        modal.addEventListener("click", event => {

            if (event.target === modal) {

                fecharDetalhes();

            }

        });


        // AMPLIAR FOTOGRAFIA

        const visualizador = document.getElementById("image-viewer");

        function ampliarImagem(caminho) {

            document.getElementById("expanded-image").src = caminho;

            visualizador.classList.add("active");

            document.body.style.overflow = "hidden";

        }

        function fecharImagem() {

            visualizador.classList.remove("active");

            document.getElementById("expanded-image").src = "";

            if (!modal.classList.contains("active")) {

                document.body.style.overflow = "";

            }

        }

        document.getElementById("close-image").addEventListener(
            "click",
            fecharImagem
        );

        visualizador.addEventListener("click", event => {

            if (event.target === visualizador) {

                fecharImagem();

            }

        });


        // WHATSAPP GERAL

        const mensagemGeral =
            "Olá! Gostaria de conversar sobre os sofás e estofados da Estoflex.";

        document.getElementById("general-whatsapp").href =
            `https://wa.me/${telefone}?text=${encodeURIComponent(mensagemGeral)}`;


        // FECHAR COM ESC

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                fecharImagem();

                fecharDetalhes();

            }

        });

    