
// --- Global State ---
window.allPropertiesData = [];

// --- UI Components ---
function createPropertyCard(p) {
    const precioFormatted = `${p.moneda} ${parseFloat(p.precio).toLocaleString()}`;
    const imagenUrl = (p.imagenes_propiedad && p.imagenes_propiedad.length > 0)
        ? p.imagenes_propiedad.find(img => img.es_principal)?.url_imagen || p.imagenes_propiedad[0].url_imagen
        : 'https://via.placeholder.com/500x300?text=Sin+Imagen';

    /* Fix for subdirectory hosting */
    let finalImgUrl = imagenUrl;
    if (finalImgUrl && finalImgUrl.startsWith('/uploads')) {
        finalImgUrl = finalImgUrl.substring(1);
    }

    const op = p.tipo_operacion?.toLowerCase();
    let tagColor = '#1a2b4c';
    if (op === 'venta') tagColor = '#c5a47e';
    if (op === 'alquiler') tagColor = '#17a2b8';

    const favorites = JSON.parse(localStorage.getItem('userFavorites')) || [];
    const isFav = favorites.includes(p.id.toString());

    return `
    <div class="property-card" onclick="window.location.href='propiedad-detalle.html?id=${p.id}'">
        <div class="card-image">
            <div class="card-fav ${isFav ? 'active' : ''}" onclick="toggleFavorite(event, this, '${p.id}')">
                <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
            </div>
            <span class="card-tag" style="background-color: ${tagColor};">${p.tipo_operacion?.toUpperCase()}</span>
            <img src="${finalImgUrl}" alt="${p.titulo}" class="active" style="object-fit:cover; height:200px; width:100%;">
        </div>
        <div class="card-info">
            <h3 class="card-title">${p.titulo}</h3>
            <div class="card-price">${precioFormatted}</div>
            <div class="card-details">
                <span><i class="fa-solid fa-bed"></i> ${p.dormitorios || 0}</span>
                <span><i class="fa-solid fa-bath"></i> ${p.banos || 0}</span>
                <span><i class="fa-solid fa-ruler-combined"></i> ${p.superficie_total || 0}m²</span>
            </div>
        </div>
    </div>`;
}

// --- Global Functions ---
window.toggleFavorite = (ev, el, id) => {
    ev.stopPropagation();
    ev.preventDefault();
    const user = localStorage.getItem('userSession');
    if (!user) {
        Swal.fire({ title: 'Inicia sesión', text: "Debes ingresar para guardar favoritos.", icon: 'info' });
        return;
    }
    el.classList.toggle('active');
    const isFav = el.classList.contains('active');
    const icon = el.querySelector('i');
    icon.className = isFav ? 'fa-solid fa-heart' : 'fa-regular fa-heart';

    let favs = JSON.parse(localStorage.getItem('userFavorites')) || [];
    if (isFav) { if (!favs.includes(id)) favs.push(id); }
    else { favs = favs.filter(f => f !== id); }
    localStorage.setItem('userFavorites', JSON.stringify(favs));
};

window.openTab = (evt, tabName) => {
    const searchResults = document.getElementById('search-results-section');
    const tabsHeader = document.querySelector('.tabs-header');
    if (searchResults) searchResults.style.display = 'none';
    if (tabsHeader) tabsHeader.style.display = 'flex';

    document.querySelectorAll('.tab-content').forEach(t => t.style.display = 'none');
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    const targetTab = document.getElementById(tabName);
    if (targetTab) targetTab.style.display = 'block';
    if (evt && evt.currentTarget) {
        evt.currentTarget.classList.add('active');
    } else {
        const btn = document.querySelector(`.tab-btn[data-tab="${tabName}"]`);
        if (btn) btn.classList.add('active');
    }
};

window.activateTabAndScroll = (tabName) => {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = '';
    const el = document.querySelector('.tabs-container');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    window.openTab(null, tabName);
};

window.clearSearch = () => {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = '';
    if (window.performSearch) window.performSearch('');
};

window.filterNavCategory = (category) => {
    const el = document.querySelector('.tabs-container');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = category;
    if (window.performSearch) window.performSearch(category);
};

// --- Initialization ---
document.addEventListener('DOMContentLoaded', async () => {
    const userMenuText = document.getElementById('user-menu-text');
    const loginBtn = document.getElementById('login-link');
    const logoutBtn = document.getElementById('logout-link');
    const loginModal = document.getElementById('loginModal');

    // Auth Session Check
    const session = JSON.parse(localStorage.getItem('userSession') || 'null');
    if (session && session.user) {
        if (userMenuText) userMenuText.innerText = session.user.nombre.split(' ')[0];
        if (loginBtn) loginBtn.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'block';
    }

    // Modal Toggles
    function resetAuthModal() {
        const loginCont = document.getElementById('login-container');
        const regCont = document.getElementById('register-container');
        const loginErr = document.getElementById('login-error');
        const regErr = document.getElementById('reg-error');
        const lForm = document.getElementById('loginForm');
        const rForm = document.getElementById('registerForm');
        if (loginCont) loginCont.style.display = 'block';
        if (regCont) regCont.style.display = 'none';
        if (loginErr) loginErr.style.display = 'none';
        if (regErr) regErr.style.display = 'none';
        if (lForm) lForm.reset();
        if (rForm) rForm.reset();
    }

    if (loginBtn) loginBtn.onclick = (e) => {
        e.preventDefault();
        resetAuthModal();
        loginModal.style.display = 'flex';
    };
    if (logoutBtn) logoutBtn.onclick = (e) => {
        e.preventDefault();
        localStorage.removeItem('userSession');
        location.reload();
    };

    const statsLink = document.getElementById('stats-link');
    if (statsLink) statsLink.onclick = (e) => {
        e.preventDefault();
        Swal.fire({ title: 'Estadísticas', text: 'El panel de estadísticas estará disponible próximamente.', icon: 'info', confirmButtonColor: '#1a2b4c' });
    };

    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) newsletterForm.onsubmit = async (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('newsletterEmail');
        if (!emailInput || !emailInput.value.trim()) return;
        const submitBtn = newsletterForm.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;

        try {
            const res = await fetch('api/newsletter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: emailInput.value.trim() })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'No se pudo registrar la suscripción.');

            Swal.fire({
                icon: 'success',
                title: '¡Suscripción confirmada!',
                text: `Recibirás nuestras novedades en ${emailInput.value.trim()}.`,
                confirmButtonColor: '#1a2b4c'
            });
            newsletterForm.reset();
        } catch (err) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: err.message || 'No se pudo registrar la suscripción.',
                confirmButtonColor: '#1a2b4c'
            });
        } finally {
            if (submitBtn) submitBtn.disabled = false;
        }
    };

    const closeModal = document.querySelector('.close-modal');
    if (closeModal) closeModal.onclick = () => loginModal.style.display = 'none';

    const goToReg = document.getElementById('go-to-register');
    const goToLog = document.getElementById('go-to-login');
    if (goToReg) goToReg.onclick = (e) => {
        e.preventDefault();
        document.getElementById('login-container').style.display = 'none';
        document.getElementById('register-container').style.display = 'block';
    };
    if (goToLog) goToLog.onclick = (e) => {
        e.preventDefault();
        document.getElementById('register-container').style.display = 'none';
        document.getElementById('login-container').style.display = 'block';
    };

    // Forms
    const loginForm = document.getElementById('loginForm');
    if (loginForm) loginForm.onsubmit = async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const errorMsg = document.getElementById('login-error');

        try {
            const res = await fetch('api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();

            if (res.ok) {
                localStorage.setItem('userSession', JSON.stringify(data));
                location.reload();
            } else {
                if (errorMsg) {
                    errorMsg.innerText = data.error || 'Error al iniciar sesión';
                    errorMsg.style.display = 'block';
                }
            }
        } catch (err) {
            console.error('Login error:', err);
            if (errorMsg) {
                errorMsg.innerText = 'Error de conexión';
                errorMsg.style.display = 'block';
            }
        }
    };

    const registerForm = document.getElementById('registerForm');
    if (registerForm) registerForm.onsubmit = async (e) => {
        e.preventDefault();
        const nombre_completo = document.getElementById('reg-nombre').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;
        const errorMsg = document.getElementById('reg-error');

        try {
            const res = await fetch('api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nombre_completo, email, password })
            });
            const data = await res.json();

            if (res.ok) {
                alert('Registro exitoso. Por favor inicia sesión.');
                // Switch to login
                document.getElementById('register-container').style.display = 'none';
                document.getElementById('login-container').style.display = 'block';
                document.getElementById('login-email').value = email;
            } else {
                if (errorMsg) {
                    errorMsg.innerText = data.error || 'Error al registrar';
                    errorMsg.style.display = 'block';
                }
            }
        } catch (err) {
            console.error('Register error:', err);
            if (errorMsg) {
                errorMsg.innerText = 'Error de conexión';
                errorMsg.style.display = 'block';
            }
        }
    };

    // --- Search Logic ---
    const searchForm = document.getElementById('searchForm');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('search-results-section');
    const searchGrid = document.getElementById('search-results-grid');
    const tabsHeader = document.querySelector('.tabs-header');

    window.performSearch = (query) => {
        query = query.toLowerCase().trim();
        if (query === '') {
            if (searchResults) searchResults.style.display = 'none';
            if (tabsHeader) tabsHeader.style.display = 'flex';
            window.openTab(null, 'destacados');
            const firstBtn = document.querySelector('.tab-btn');
            if (firstBtn) firstBtn.classList.add('active');
            return;
        }
        if (tabsHeader) tabsHeader.style.display = 'none';
        document.querySelectorAll('.tab-content').forEach(t => t.style.display = 'none');
        if (searchResults) searchResults.style.display = 'block';

        const matches = window.allPropertiesData.filter(p => {
            const searchStr = `${p.titulo || ''} ${p.barrio || ''} ${p.tipo_inmueble || ''} ${p.tipo_operacion || ''} ${p.descripcion || ''} ${p.precio || ''} ${p.moneda || ''}`.toLowerCase();
            return searchStr.includes(query);
        });

        if (searchGrid) {
            searchGrid.innerHTML = matches.map(m => createPropertyCard(m)).join('');
            const noResults = document.getElementById('no-results');
            if (noResults) noResults.style.display = matches.length ? 'none' : 'block';
            searchGrid.style.display = matches.length ? 'grid' : 'none';
        }
    };

    if (searchInput) {
        searchInput.oninput = (e) => window.performSearch(e.target.value);
    }
    if (searchForm) {
        searchForm.onsubmit = (e) => {
            e.preventDefault();
            window.performSearch(searchInput.value);
        };
    }

    // --- Load Data ---
    try {
        const res = await fetch('api/propiedades');
        const props = await res.json();
        window.allPropertiesData = props;

        const containers = {
            destacados: document.querySelector('#destacados .properties-grid'),
            oportunidades: document.querySelector('#oportunidades .properties-grid'),
            alquileres: document.querySelector('#alquileres .properties-grid'),
            nuevos: document.querySelector('#nuevos .properties-grid')
        };

        Object.values(containers).forEach(c => { if (c) c.innerHTML = ''; });

        props.forEach(p => {
            const card = createPropertyCard(p);
            if (containers.nuevos) containers.nuevos.innerHTML += card;
            if (p.destacada && containers.destacados) containers.destacados.innerHTML += card;
            if (p.tipo_operacion?.toLowerCase() === 'venta' && containers.oportunidades) containers.oportunidades.innerHTML += card;
            if (p.tipo_operacion?.toLowerCase() === 'alquiler' && containers.alquileres) containers.alquileres.innerHTML += card;
        });

        const urlTab = new URLSearchParams(window.location.search).get('tab');
        if (urlTab && ['destacados', 'oportunidades', 'alquileres', 'nuevos'].includes(urlTab)) {
            window.activateTabAndScroll(urlTab);
        }
    } catch (e) {
        console.error(e);
    }
});
