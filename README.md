# Pousada Quatro Estações

Site institucional da Pousada Quatro Estações, localizada na Serra do Cipó, em Santana do Riacho – MG.

## Objetivo

Apresentar a pousada, suas acomodações, estrutura, galeria de fotos, passeios e informações de localização, facilitando o contato e o acesso às reservas.

## Tecnologias

- HTML5
- CSS3
- JavaScript
- Leaflet.js e OpenStreetMap para o mapa interativo do passeio

## Páginas

- Home
- A Pousada
- Chalés
- Galeria
- Passeios
- Localização

## Recursos implementados

- Layout responsivo para diferentes tamanhos de tela.
- Navegação entre as páginas do site.
- Galerias de imagens com lightbox.
- Apresentação do passeio de quadriciclo.
- Mapa interativo com o trajeto principal de ida, a partir de dados geográficos exportados em KMZ e convertidos para GeoJSON.

## Estrutura resumida

```text
site-pousada/
├── _arquivos/
│   ├── index.html
│   ├── a-pousada.html
│   ├── chales.html
│   ├── galeria.html
│   ├── passeios.html
│   └── localizacao.html
├── _css/
│   ├── global.css
│   └── ...
├── assets/
│   ├── fotos/
│   ├── logo/
│   └── mapa/
│       └── rota-quadriciclo.geojson
└── JS/
    ├── script.js
    └── mapa-passeio.js
```

## Executar localmente

Como o mapa carrega um arquivo GeoJSON com `fetch()`, abra o projeto por um servidor local, e não diretamente pelo endereço `file://`.

No VS Code, uma opção simples é utilizar a extensão **Live Server**:
1. Abra a pasta do projeto.
2. Clique com o botão direito no arquivo `index.html` dentro de `_arquivos`.
3. Selecione **Open with Live Server**.

## Publicação

O projeto pode ser publicado como site estático pelo GitHub Pages. Como as páginas HTML estão dentro de `_arquivos`, configure a publicação de acordo com a estrutura do repositório ou mova os arquivos de entrada para a raiz em uma etapa futura, ajustando os caminhos relativos.

## Observações

- O mapa apresenta o percurso principal de ida fornecido pela pousada.
- O trajeto alternativo de volta não está incluído.
- O mapa utiliza tiles do OpenStreetMap e a biblioteca Leaflet carregada por CDN.
