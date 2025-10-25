const URL = "https://images-api.nasa.gov/search?q=";

document.addEventListener("DOMContentLoaded", () => {
    const buscarBtn = document.getElementById("btnBuscar");
    const input = document.getElementById("inputBuscar");

    buscarBtn.addEventListener("click", busqueda);

    function busqueda() {
        const query = input.value;
        if (query === "") return;

        fetch(URL + query)
            .then(response => response.json())
            .then(data => {
                cargarResultados(data.collection.items);
            })
            .catch(error => console.error("Error al cargar los datos:", error));
    }

    function cargarResultados(data) {
        const container = document.getElementById("contenedor");
        container.innerHTML = "";
        console.log(data);
        data.forEach((item) => {
            var title = item.data[0].title;
            var img = item.links[0].href;
            var description = item.data[0].description;
            var date = item.data[0].date_created;

            const card = `
                <div class="card">
                    <img class="card-img-top" src="${img}" alt="Card image cap">
                    <div class="card-body">
                        <h5 class="card-title">${title}</h5>
                        <div class="card-scroll">
                            <p class="card-text">${description}</p>
                        </div>
                        <p class="card-text"><small class="text-muted">${date}</small></p>
                    </div>
                </div>
            `;

            container.innerHTML += card;
        });
    }

});