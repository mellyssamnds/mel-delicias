# 🐝 mel delícias | Confeitaria Artesanal

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)


Site institucional responsivo e minimalista desenvolvido para a confeitaria artesanal **mel delícias**. O projeto foi construído como parte da avaliação da disciplina de Desenvolvimento Web Front-end, aplicando conceitos de identidade visual, estruturação semântica, estilização customizada e interatividade.

## 🍰 Sobre o Projeto

A **mel delícias** nasceu do desejo de criar um espaço onde o tempo passa mais devagar. O site reflete essa proposta visual, utilizando uma paleta de cores baseada em tons de mel, tipografia que remete a máquinas de escrever e uma navegação fluida, pensada para proporcionar a mesma sensação de conforto da cafeteria física.

## ✨ Funcionalidades

-   **Design Responsivo:** Layout adaptável para computadores, tablets e celulares (mobile-first).
-   **Identidade Visual Customizada:** Uso de variáveis CSS para aplicar a paleta de cores (Laranja Mel, Branco Creme, Preto Suave) e as fontes (_Cutive Mono_ e _Poppins_) sobre os componentes do Bootstrap.
-   **Catálogo Dinâmico:** Os produtos são renderizados via JavaScript a partir de um _array_ de objetos, facilitando a manutenção e inclusão de novos itens.
-   **Busca e Filtros:** Sistema de pesquisa por nome (com remoção de acentos) e filtros por categoria.
-   **Sistema de Favoritos:** Permite salvar produtos favoritos utilizando o `localStorage` do navegador, mantendo os dados mesmo após recarregar a página.
-   **Integração com API (ViaCEP):** Consulta em tempo real do CEP preenchido no formulário de contato para autocompletar os campos de Cidade e UF, com tratamento de erros de conexão.
-   **Validação de Formulário:** Validação em tempo real dos campos de contato usando JavaScript puro.
-   **Modais Interativos:** Janelas de detalhes dos produtos na Home e no Catálogo.

## 🛠️ Tecnologias Utilizadas

-   **HTML5:** Estruturação semântica do conteúdo.
-   **CSS3:** Estilização, animações e variáveis de ambiente. 
-   **Bootstrap 5:** Sistema de grid, componentes (Navbar, Carousel, Cards, Modal, Forms) e responsividade base.
-   **JavaScript (ES6+):** Manipulação do DOM, eventos, funções assíncronas (`async/await`), consumo de API (`fetch`) e lógica de negócios. 
-   **Google Fonts:** Tipografia do projeto.
-   **Unsplash / Google Imagens:** Fotos ilustrativas dos produtos.
  
## 📁 Estrutura de Arquivos

```
mel-delicias/
│
├── Descritivo Empresa mel delícias.pdf         # Documentação do projeto
├── index.html                                  # Página inicial
├── sobre.html                                  # Página sobre a empresa
├── produtos.html                               # Catálogo de produtos
├── contato.html                                # Página de contato
├── README.md                                   # Documentação do projeto
├── LICENSE                                     # Licença do projeto
│
├── css/
│   └── style.css                               # Estilos customizados e overrides do Bootstrap
│
├── js/
│   └── script.js                               # Lógica do catálogo, validações, API e favoritos
│
└── imagens/                                    # Assets visuais (logos, fotos de produtos, favicons)
```

## 🚀 Como executar o projeto localmente

1.  Clone o repositório:
    
```
git clone https://github.com/mellyssamnds/mel-delicias.git
```

2.  Navegue até a pasta do projeto.
    
3.  Abra o arquivo `index.html` no seu navegador (ou utilize a extensão _Live Server_ no VS Code).
    
## 🌐 Acesso Online

O projeto está hospedado no GitHub Pages. Acesso pelo link: https://mellyssamnds.github.io/mel-delicias/
    
## 📝 Notas de Transparência

-   **Imagens:** As imagens de produtos e ambientes foram obtidas por meio de pesquisa no Google Imagens (provenientes de bancos de imagens gratuitos) e são utilizadas exclusivamente para fins educacionais e ilustrativos.
-   **Desenvolvimento:** A estrutura lógica e visual do projeto foi desenvolvida pela autora. A Inteligência Artificial foi utilizada como ferramenta de apoio para revisão de boas práticas, indentação, correção de bugs e implementação de lógicas complexas (como a integração com a API ViaCEP e o sistema de favoritos com `localStorage`), garantindo um código limpo e funcional.

