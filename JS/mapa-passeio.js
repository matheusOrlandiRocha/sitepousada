document.addEventListener("DOMContentLoaded", async () => {
    const elementoMapa = document.getElementById("mapa-passeio");

    // Esta página não possui mapa? Encerra sem afetar as demais páginas.
    if (!elementoMapa || typeof L === "undefined") return;

    const mapa = L.map(elementoMapa, {
        scrollWheelZoom: false
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
    }).addTo(mapa);

    try {
        const resposta = await fetch("../assets/mapa/rota-quadriciclo.geojson");

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar o arquivo GeoJSON.");
        }

        const dados = await resposta.json();

        const camadaRota = L.geoJSON(dados, {
            filter: (feature) => feature.properties.type === "route",
            style: {
                color: "#C9785A",
                weight: 5,
                opacity: 0.9,
                lineCap: "round",
                lineJoin: "round"
            }
        }).addTo(mapa);

        L.geoJSON(dados, {
            filter: (feature) => feature.properties.type === "marker",
            pointToLayer: (feature, latlng) => {
                const cor = feature.properties.name.includes("Pousada")
                    ? "#1F5D4A"
                    : "#D9A441";

                return L.circleMarker(latlng, {
                    radius: 9,
                    color: "#FFFFFF",
                    weight: 2,
                    fillColor: cor,
                    fillOpacity: 1
                });
            },
            onEachFeature: (feature, camada) => {
                camada.bindPopup(`<strong>${feature.properties.name}</strong>`);
            }
        }).addTo(mapa);

        const limites = camadaRota.getBounds();

        if (limites.isValid()) {
            mapa.fitBounds(limites, { padding: [28, 28] });
        } else {
            mapa.setView([-19.306, -43.625], 13);
        }

    } catch (erro) {
        console.error("Erro ao carregar o mapa do passeio:", erro);
        elementoMapa.innerHTML =
            '<p class="mapa-erro">Não foi possível carregar o mapa neste momento. ' +
            'Use o botão abaixo para abrir o trajeto no Google Maps.</p>';
    }
});
