document.addEventListener('DOMContentLoaded', function() {
    // Video data con videos de YouTube de ejemplo
    const videos = [
        {
            id: 'v-dzEv7ujeI',
            title: 'Agendamiento de citas médicas con IzyBot',
            thumbnail: 'https://img.youtube.com/vi/v-dzEv7ujeI/hqdefault.jpg',
            duration: '',
            date: ''
        },
        {
            id: 'jElhai8Gdgk',
            title: 'Cancelar citas médicas con IzyBot',
            thumbnail: 'https://img.youtube.com/vi/jElhai8Gdgk/hqdefault.jpg',
            duration: '',
            date: ''
        },
        {
            id: 'g8ZvlUOILUs',
            title: 'Reagendamiento de citas con IzyBot',
            thumbnail: 'https://img.youtube.com/vi/g8ZvlUOILUs/hqdefault.jpg',
            duration: '',
            date: ''
        },
        {
            id: 'ISrzbxivodM',
            title: 'Registro de datos con #IzyBot',
            thumbnail: 'https://img.youtube.com/vi/ISrzbxivodM/hqdefault.jpg',
            duration: '',
            date: ''
        },
      {
            id: 'EZ3bTOFgmpE',
           title: 'Actualizar datos para agendamiento de citas con #IzyBot',
           thumbnail: 'https://img.youtube.com/vi/EZ3bTOFgmpE/hqdefault.jpg',
           duration: '',           
           date: ''
       }
//      {
//            id: 'LXb3EKWsInQ',
//            title: 'Trámites en línea para afiliados-Video Tutorial',
//            thumbnail: 'https://img.youtube.com/vi/LXb3EKWsInQ/hqdefault.jpg',
//            duration: '17:20',
//            date: '25 de mayo de 2024'
//        }
    ];

    // Seleccionar elementos del DOM
    const carouselInner = document.querySelector('#afiliacionVideoCarousel .carousel-inner');
    const carouselIndicators = document.querySelector('#afiliacionVideoCarousel .carousel-indicators');
    const videoModalElement = document.getElementById('afiliacionVideoModal');
    const videoFrame = document.getElementById('afiliacionVideoFrame');
    const videoModalLabel = document.getElementById('afiliacionVideoModalLabel');
    
    // Verificar que los elementos existan antes de continuar
    if (!carouselInner || !carouselIndicators || !videoModalElement || !videoFrame || !videoModalLabel) {
        console.error('No se encontraron todos los elementos necesarios en el DOM');
        return;
    }
    
    // Inicializar el modal de Bootstrap
    let videoModal;
    try {
        videoModal = new bootstrap.Modal(videoModalElement);
    } catch (error) {
        console.error('Error al inicializar el modal de Bootstrap:', error);
        return;
    }

    // Calcular elementos por slide basado en el ancho de la pantalla
    function getItemsPerSlide() {
        if (window.innerWidth < 768) return 1;
        if (window.innerWidth < 992) return 2;
        return 3;
    }

    // Inicializar carrusel
    function initCarousel() {
        const itemsPerSlide = getItemsPerSlide();
        const totalSlides = Math.ceil(videos.length / itemsPerSlide);
        
        // Limpiar contenido existente
        carouselInner.innerHTML = '';
        carouselIndicators.innerHTML = '';
        
        // Crear slides
        for (let i = 0; i < totalSlides; i++) {
            // Crear slide
            const slide = document.createElement('div');
            slide.className = `carousel-item ${i === 0 ? 'active' : ''}`;
            
            // Crear fila para videos
            const row = document.createElement('div');
            row.className = 'row';
            
            // Añadir videos a este slide
            for (let j = 0; j < itemsPerSlide; j++) {
                const videoIndex = i * itemsPerSlide + j;
                if (videoIndex < videos.length) {
                    const video = videos[videoIndex];
                    
                    // Crear columna
                    const col = document.createElement('div');
                    col.className = `col-${12 / itemsPerSlide} d-flex`;
                    
                    // Crear tarjeta de video
                    const card = document.createElement('div');
                    card.className = 'afiliacion-video-card w-100';
                    card.setAttribute('data-video-id', video.id);
                    
                    // Contenido de la tarjeta - SIN IFRAME DE PREVISUALIZACIÓN para evitar warnings
                    card.innerHTML = `
                        <div class="afiliacion-thumbnail-container">
                            <img src="${video.thumbnail}" alt="${video.title}">
                            <div class="afiliacion-play-button"></div>
                            <div class="afiliacion-video-duration">${video.duration}</div>
                        </div>
                        <div class="afiliacion-card-body">
                            <div class="afiliacion-card-title">${video.title}</div>
                            <p class="afiliacion-card-text">${video.date}</p>
                        </div>
                    `;
                    
                    // Añadir evento click para abrir modal
                    card.addEventListener('click', function() {
                        openVideoModal(video.id, video.title);
                    });
                    
                    col.appendChild(card);
                    row.appendChild(col);
                }
            }
            
            slide.appendChild(row);
            carouselInner.appendChild(slide);
            
            // Crear indicador
            const indicator = document.createElement('button');
            indicator.setAttribute('type', 'button');
            indicator.setAttribute('data-bs-target', '#afiliacionVideoCarousel');
            indicator.setAttribute('data-bs-slide-to', i.toString());
            if (i === 0) {
                indicator.classList.add('active');
            }
            carouselIndicators.appendChild(indicator);
        }
    }

    // Función para abrir el modal con el video
    function openVideoModal(videoId, videoTitle) {
        if (!videoId || !videoTitle) {
            console.error('ID de video o título no proporcionados');
            return;
        }
        
        // Actualizar título del modal
        videoModalLabel.textContent = videoTitle;
        
        // Cargar el video solo cuando se abre el modal para evitar problemas de rendimiento
        videoFrame.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
        
        // Mostrar el modal
        videoModal.show();
    }

    // Limpiar el iframe cuando se cierra el modal para detener la reproducción
    videoModalElement.addEventListener('hidden.bs.modal', function() {
        videoFrame.src = '';
    });

    // Inicializar carrusel
    initCarousel();

    // Reinicializar carrusel cuando cambia el tamaño de la ventana
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(initCarousel, 300);
    });
});