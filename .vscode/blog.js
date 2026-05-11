const API_KEY = '77a30ffb77964821b35f04114f8a6793'; 

const query = encodeURIComponent('(derecho OR leyes OR "Corte Constitucional" OR "gobierno") AND Colombia');
const url = `https://newsapi.org/v2/everything?q=${query}&domains=ambitojuridico.com,presidencia.gov.co,eltiempo.com,elespectador.com&language=es&sortBy=publishedAt&apiKey=${API_KEY}`;

async function cargarBlog() {
    const contenedor = document.getElementById('blog-container');
    
    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.articles && data.articles.length > 0) {
            contenedor.innerHTML = '';
            
            // Usamos el index para el efecto zig-zag de los puntitos
            data.articles.slice(0, 9).forEach((articulo, index) => {
                const card = document.createElement('div');
                card.className = 'tarjeta-info';
                
                // Lógica de zig-zag: si el índice es par (0, 2, 4...) derecha, si es impar izquierda
                const clasePuntitos = (index % 2 === 0) ? 'puntitos-br' : 'puntitos-bl';
                
                const imgUrl = articulo.urlToImage ? articulo.urlToImage : 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1000';

                card.innerHTML = `
                    <div class="noticia-img-container">
                        <img src="${imgUrl}" class="noticia-imagen" onerror="this.src='https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=1000';" alt="Justicia">
                    </div>
                    <div class="contenido-tarjeta">
                        <p class="meta-data">${articulo.source.name} | ${new Date(articulo.publishedAt).toLocaleDateString()}</p>
                        <h2 class="dorado-titulo">${articulo.title}</h2>
                        <p class="texto-descripcion">${articulo.description || 'Actualidad jurídica en Colombia. Información oficial y análisis legal de última hora.'}</p>
                        <br>
                        <a href="${articulo.url}" target="_blank" style="color:#d4af37; text-decoration:none; font-size:13px; font-weight:bold; border-bottom: 1px solid;">LEER NOTICIA COMPLETA</a>
                    </div>
                    <div class="puntitos ${clasePuntitos}"></div>
                `;
                contenedor.appendChild(card);
            });
        }
    } catch (error) {
        contenedor.innerHTML = '<p style="text-align:center; color:#d4af37;">Error cargando las noticias. Intente de nuevo más tarde.</p>';
    }
}

document.addEventListener('DOMContentLoaded', cargarBlog);