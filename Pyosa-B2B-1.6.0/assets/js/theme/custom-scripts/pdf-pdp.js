async function urlExists(url) {
    try {
        const response = await fetch(url, { method: "GET" });
        return response.ok; // true si status 200-299
    } catch (error) {
        return false;
    }
}

(async () => {
    const botones = document.querySelectorAll('.certificates__product--button');
    const tabFilesContent = document.querySelector('.tab--files');
    const tabFiles = document.querySelector('#tab-files');

    let algunaUrlValida = false;

    for (const btn of botones) {
        const url = btn.getAttribute('href');
        const exists = await urlExists(url);

        if (!exists) {
            btn.style.display = 'none';
            btn.closest('.certificates__product').style.display = 'none';
        } else {
            algunaUrlValida = true;
        }
    }

    // Si ningún botón tiene URL válida, ocultamos la tab y el contenido del tab
    if (!algunaUrlValida) {
        tabFilesContent.style.display = 'none';
        tabFiles.style.display = 'none';
    }
})();
