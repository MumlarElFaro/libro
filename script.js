document.addEventListener('DOMContentLoaded', function () {
    const book = document.getElementById('book');
    const cover = document.getElementById('cover');
    const pagesContainer = document.getElementById('pages-container');
    const pages = document.querySelectorAll('.page');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const closeBtn = document.getElementById('close-btn');
    const prevArea = document.getElementById('prev-area');
    const nextArea = document.getElementById('next-area');

    // Controles de música
    const playBtn = document.getElementById('play-btn');
    const pauseBtn = document.getElementById('pause-btn');
    const stopBtn = document.getElementById('stop-btn');
    const musicInfo = document.getElementById('music-info');

    // Elementos de audio
    const audioElements = {
        0: document.getElementById('music-page1'),
        1: document.getElementById('music-page2'),
        2: document.getElementById('music-page3'),
        3: document.getElementById('music-page4')
    };

    const songNames = {
        0: "Ambiente Misterioso",
        1: "Bosque Encantado",
        2: "Aventura Épica",
        3: "Final Feliz"
    };

    let currentPage = 0;
    const totalPages = pages.length;
    let currentAudio = null;

    // Objeto para guardar las imágenes subidas
    const uploadedImages = {
        character: null,
        scene: null,
        object: null
    };

    // Inicializar uploaders para cada página
    initializeUploader(2, 'character');
    initializeUploader(3, 'scene');
    initializeUploader(4, 'object');

    function initializeUploader(pageNumber, type) {
        const uploadArea = document.getElementById(`upload-area-${pageNumber}`);
        const fileInput = document.getElementById(`file-input-${pageNumber}`);
        const previewContainer = document.getElementById(`preview-${pageNumber}`);
        const previewImage = document.getElementById(`preview-image-${pageNumber}`);
        const uploadBtn = document.getElementById(`upload-btn-${pageNumber}`);

        let selectedFile = null;

        // Click en área de upload
        uploadArea.addEventListener('click', () => fileInput.click());

        // Cambio de archivo
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                selectedFile = e.target.files[0];
                previewImage.src = URL.createObjectURL(selectedFile);
                previewContainer.style.display = 'flex';
                uploadArea.style.display = 'none';
            }
        });

        // Drag and drop
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');

            if (e.dataTransfer.files.length > 0) {
                selectedFile = e.dataTransfer.files[0];
                if (selectedFile.type.startsWith('image/')) {
                    previewImage.src = URL.createObjectURL(selectedFile);
                    previewContainer.style.display = 'flex';
                    uploadArea.style.display = 'none';
                }
            }
        });

        // Guardar imagen
        uploadBtn.addEventListener('click', () => {
            if (selectedFile) {
                // En un entorno real, aquí enviarías la imagen al servidor
                // Por ahora, guardamos la URL local en localStorage
                uploadedImages[type] = previewImage.src;
                localStorage.setItem('uploadedImages', JSON.stringify(uploadedImages));

                alert(`¡${type} guardado exitosamente!`);
                updateFinalPage();
            }
        });
    }

    // Cargar imágenes guardadas
    function loadSavedImages() {
        const saved = localStorage.getItem('uploadedImages');
        if (saved) {
            const images = JSON.parse(saved);
            Object.assign(uploadedImages, images);
            updateFinalPage();
        }
    }

    // Actualizar página final
    function updateFinalPage() {
        if (uploadedImages.character) {
            document.getElementById('final-character').src = uploadedImages.character;
        }
        if (uploadedImages.scene) {
            document.getElementById('final-scene').src = uploadedImages.scene;
        }
        if (uploadedImages.object) {
            document.getElementById('final-object').src = uploadedImages.object;
        }
    }

    // Abrir libro al hacer clic en la portada
    cover.addEventListener('click', function () {
        book.classList.add('open');
        currentPage = 0;
        updatePageVisibility();
        playCurrentPageMusic();
        loadSavedImages();
    });

    // Pasar a la página siguiente
    nextArea.addEventListener('click', function (e) {
        e.stopPropagation();
        if (currentPage < totalPages - 1) {
            currentPage++;
            updatePageVisibility();
            playCurrentPageMusic();
        } else {
            closeBook();
        }
    });

    // Volver a la página anterior
    prevArea.addEventListener('click', function (e) {
        e.stopPropagation();
        if (currentPage > 0) {
            currentPage--;
            updatePageVisibility();
            playCurrentPageMusic();
        }
    });

    // Controles de música
    playBtn.addEventListener('click', function () {
        if (currentAudio) {
            currentAudio.play();
            musicInfo.textContent = `Reproduciendo: ${songNames[currentPage]}`;
        }
    });

    pauseBtn.addEventListener('click', function () {
        if (currentAudio) {
            currentAudio.pause();
            musicInfo.textContent = `Pausado: ${songNames[currentPage]}`;
        }
    });

    stopBtn.addEventListener('click', function () {
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
            musicInfo.textContent = "Música: Detenida";
        }
    });

    // Cerrar libro
    closeBtn.addEventListener('click', closeBook);

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeBook();
        }
    });

    // Actualizar visibilidad de páginas
    function updatePageVisibility() {
        pages.forEach((page, index) => {
            if (index === currentPage) {
                page.style.display = 'flex';
            } else {
                page.style.display = 'none';
            }
        });
    }

    // Reproducir música de la página actual
    function playCurrentPageMusic() {
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }

        currentAudio = audioElements[currentPage];
        if (currentAudio) {
            currentAudio.play().catch(e => {
                console.log("La reproducción automática fue bloqueada:", e);
                musicInfo.textContent = "Click ▶ para reproducir";
            });
            musicInfo.textContent = `Reproduciendo: ${songNames[currentPage]}`;
        }
    }

    // Función para cerrar el libro
    function closeBook() {
        book.classList.remove('open');
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
            musicInfo.textContent = "Música: Desactivada";
        }
        currentPage = 0;
        updatePageVisibility();
    }

    // Inicializar
    updatePageVisibility();
    loadSavedImages();
});