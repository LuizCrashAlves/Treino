function browse(page) {
    const content = document.getElementById("content");

    if (page === "exercise1") {
        content.innerHTML = "<h3>Supino</h3><p>8 repetições</p>"
    }

    if (page === "exercise2") {
        content.innerHTML = "<h3>Leg press 45º</h3><p>8 repetições</p>"
    }

    history.pushState({page}, page, "/" + page);

};

window.onpopstate = (event) => {
    if (event.state) {
        browse(event.state.page);
    }
};

browse("exercise1");