// Application data and state management
let app;

// Predefined data
const USERS = [
    {
        id: 1,
        firstName: "Анна",
        lastName: "Петрова",
        email: "anna@example.com",
        password: "123456"
    },
    {
        id: 2,
        firstName: "Михаил",
        lastName: "Сидоров",
        email: "mikhail@example.com",
        password: "123456"
    },
    {
        id: 3,
        firstName: "Елена",
        lastName: "Козлова",
        email: "elena@example.com",
        password: "123456"
    }
];

const TRAVELS = [
    {
        id: 1,
        title: "Путешествие в Санкт-Петербург",
        description: "Удивительная поездка в культурную столицу России. Посетили множество музеев и дворцов.",
        authorId: 1,
        location: {
            coordinates: {
                latitude: 59.9311,
                longitude: 30.3609
            },
            address: "Санкт-Петербург, Россия"
        },
        imageUrl: "https://images.unsplash.com/photo-1555214025-f198ba282b84?w=600&h=400&fit=crop",
        cost: {
            amount: 25000,
            currency: "RUB"
        },
        culturalSites: [
            "Эрмитаж",
            "Петергоф",
            "Исаакиевский собор",
            "Дворцовая площадь",
            "Казанский собор"
        ],
        createdAt: "2025-01-15T10:30:00Z"
    },
    {
        id: 2,
        title: "Поездка в Казань",
        description: "Знакомство с татарской культурой и кухней. Посетили Кремль и мечеть Кул-Шариф.",
        authorId: 2,
        location: {
            coordinates: {
                latitude: 55.8304,
                longitude: 49.0661
            },
            address: "Казань, Татарстан, Россия"
        },
        imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
        cost: {
            amount: 18000,
            currency: "RUB"
        },
        culturalSites: [
            "Казанский Кремль",
            "Мечеть Кул-Шариф",
            "Благовещенский собор",
            "Башня Сююмбике",
            "Национальный музей РТ"
        ],
        createdAt: "2025-01-10T14:20:00Z"
    },
    {
        id: 3,
        title: "Экскурсия по Золотому кольцу",
        description: "Автобусный тур по древним русским городам. Увидели множество церквей и монастырей.",
        authorId: 3,
        location: {
            coordinates: {
                latitude: 56.8431,
                longitude: 60.6454
            },
            address: "Сергиев Посад, Московская область"
        },
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
        cost: {
            amount: 35000,
            currency: "RUB"
        },
        culturalSites: [
            "Троице-Сергиева лавра",
            "Ростовский кремль",
            "Спасо-Преображенский монастырь",
            "Церковь Ильи Пророка в Ярославле",
            "Успенский собор во Владимире"
        ],
        createdAt: "2025-01-05T09:15:00Z"
    },
    {
        id: 4,
        title: "Отдых на Байкале",
        description: "Незабываемые дни на берегу самого глубокого озера в мире. Чистейший воздух и природа.",
        authorId: 1,
        location: {
            coordinates: {
                latitude: 53.5587,
                longitude: 107.9773
            },
            address: "Озеро Байкал, Иркутская область"
        },
        imageUrl: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop",
        cost: {
            amount: 450,
            currency: "USD"
        },
        culturalSites: [
            "Шаман-камень",
            "Ольхон",
            "Листвянка",
            "Музей Байкала",
            "Буддийские дацаны"
        ],
        createdAt: "2024-12-20T16:45:00Z"
    },
    {
        id: 5,
        title: "Путешествие в Сочи",
        description: "Отдых на Черноморском побережье. Сочетание моря, гор и олимпийских объектов.",
        authorId: 2,
        location: {
            coordinates: {
                latitude: 43.6028,
                longitude: 39.7342
            },
            address: "Сочи, Краснодарский край"
        },
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
        cost: {
            amount: 28000,
            currency: "RUB"
        },
        culturalSites: [
            "Олимпийский парк",
            "Дендрарий",
            "Воронцовские пещеры",
            "Агурские водопады",
            "Красная Поляна"
        ],
        createdAt: "2024-12-15T11:30:00Z"
    }
];

const CURRENCIES = [
    {code: "RUB", symbol: "₽", name: "Российский рубль"},
    {code: "USD", symbol: "$", name: "Доллар США"},
    {code: "EUR", symbol: "€", name: "Евро"}
];

class TravelDiary {
    constructor() {
        this.users = [...USERS];
        this.travels = [...TRAVELS];
        this.currencies = [...CURRENCIES];
        this.currentUser = null;
        this.currentTravel = null;
        this.nextUserId = 4;
        this.nextTravelId = 6;
    }

    init() {
        this.setupEventListeners();
        this.showPage('auth-page');
        console.log('Travel Diary initialized');
    }

    showPage(pageId) {
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => page.classList.add('hidden'));
        
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.remove('hidden');
        }
    }

    login(email, password) {
        console.log('Attempting login with:', email, password);
        const user = this.users.find(u => u.email === email && u.password === password);
        if (user) {
            this.currentUser = user;
            this.showDashboard();
            return true;
        }
        return false;
    }

    register(firstName, lastName, email, password) {
        if (this.users.find(u => u.email === email)) {
            return false;
        }

        const newUser = {
            id: this.nextUserId++,
            firstName,
            lastName,
            email,
            password
        };

        this.users.push(newUser);
        this.currentUser = newUser;
        this.showDashboard();
        return true;
    }

    logout() {
        this.currentUser = null;
        this.showPage('auth-page');
    }

    showDashboard() {
        const greetingElement = document.getElementById('user-greeting');
        if (greetingElement) {
            greetingElement.textContent = `Добро пожаловать, ${this.currentUser.firstName}!`;
        }
        this.renderMyTravels();
        this.showPage('dashboard-page');
    }

    renderMyTravels() {
        const container = document.getElementById('my-travels-list');
        if (!container) return;

        const myTravels = this.travels.filter(t => t.authorId === this.currentUser.id);
        
        if (myTravels.length === 0) {
            container.innerHTML = '<div class="empty-state"><h3>У вас пока нет путешествий</h3><p>Добавьте свое первое путешествие, чтобы поделиться впечатлениями!</p></div>';
            return;
        }

        container.innerHTML = myTravels.map(travel => this.createTravelCard(travel)).join('');
    }

    createTravelCard(travel) {
        const author = this.users.find(u => u.id === travel.authorId);
        const currency = this.currencies.find(c => c.code === travel.cost.currency);
        const formattedDate = new Date(travel.createdAt).toLocaleDateString('ru-RU');
        
        return `
            <div class="travel-card" data-travel-id="${travel.id}">
                <img src="${travel.imageUrl}" alt="${travel.title}" class="travel-card-image" loading="lazy">
                <div class="travel-card-content">
                    <h3 class="travel-card-title">${travel.title}</h3>
                    <p class="travel-card-author">Автор: ${author.firstName} ${author.lastName}</p>
                    <p class="travel-card-description">${travel.description}</p>
                    <div class="travel-card-details">
                        <div class="travel-detail-item location">
                            <strong>Местоположение:</strong> ${travel.location.address}
                        </div>
                        <div class="travel-detail-item cost">
                            <strong>Стоимость:</strong> <span class="travel-cost">${travel.cost.amount.toLocaleString()} ${currency.symbol}</span>
                        </div>
                        <div class="travel-detail-item cultural">
                            <strong>Места:</strong> ${travel.culturalSites.slice(0, 2).join(', ')}${travel.culturalSites.length > 2 ? '...' : ''}
                        </div>
                    </div>
                    <div class="travel-date">${formattedDate}</div>
                </div>
            </div>
        `;
    }

    addTravel(travelData) {
        const newTravel = {
            id: this.nextTravelId++,
            ...travelData,
            authorId: this.currentUser.id,
            createdAt: new Date().toISOString()
        };

        this.travels.unshift(newTravel);
        this.showSuccessMessage('Путешествие успешно добавлено!');
        this.showDashboard();
    }

    updateTravel(id, travelData) {
        const index = this.travels.findIndex(t => t.id === id);
        if (index !== -1) {
            this.travels[index] = {
                ...this.travels[index],
                ...travelData
            };
            this.showSuccessMessage('Путешествие успешно обновлено!');
            this.showTravelDetail(id);
        }
    }

    showTravelDetail(id) {
        const travel = this.travels.find(t => t.id === id);
        if (!travel) return;

        this.currentTravel = travel;
        const author = this.users.find(u => u.id === travel.authorId);
        const currency = this.currencies.find(c => c.code === travel.cost.currency);
        const formattedDate = new Date(travel.createdAt).toLocaleDateString('ru-RU', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        document.getElementById('travel-detail-title').textContent = travel.title;
        
        const editBtn = document.getElementById('edit-travel-btn');
        if (travel.authorId === this.currentUser.id) {
            editBtn.classList.remove('hidden');
        } else {
            editBtn.classList.add('hidden');
        }

        const content = `
            <div class="travel-detail-header">
                <img src="${travel.imageUrl}" alt="${travel.title}" class="travel-detail-image" loading="lazy">
            </div>
            
            <div class="travel-detail-info">
                <div class="travel-detail-section">
                    <h3>Описание</h3>
                    <p>${travel.description}</p>
                </div>
                
                <div class="travel-detail-section">
                    <h3>Автор</h3>
                    <p>${author.firstName} ${author.lastName}</p>
                </div>
                
                <div class="travel-detail-section">
                    <h3>Местоположение</h3>
                    <div class="location-info">
                        <p><strong>Адрес:</strong> ${travel.location.address}</p>
                        <div class="coordinates">
                            <strong>Координаты:</strong> ${travel.location.coordinates.latitude.toFixed(4)}, ${travel.location.coordinates.longitude.toFixed(4)}
                        </div>
                    </div>
                </div>
                
                <div class="travel-detail-section">
                    <h3>Стоимость</h3>
                    <p class="travel-cost">${travel.cost.amount.toLocaleString()} ${currency.symbol}</p>
                </div>
                
                <div class="travel-detail-section">
                    <h3>Места культурного наследия</h3>
                    <ul class="cultural-sites-list">
                        ${travel.culturalSites.map(site => `<li>${site}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="travel-detail-section">
                    <h3>Дата создания</h3>
                    <p>${formattedDate}</p>
                </div>
            </div>
        `;

        document.getElementById('travel-detail-content').innerHTML = content;
        this.showPage('travel-detail-page');
    }

    showAllTravels() {
        this.renderAllTravels('all');
        this.showPage('all-travels-page');
    }

    renderAllTravels(filter = 'all') {
        const container = document.getElementById('all-travels-list');
        let travelsToShow = this.travels;

        if (filter === 'my') {
            travelsToShow = this.travels.filter(t => t.authorId === this.currentUser.id);
        }

        if (travelsToShow.length === 0) {
            container.innerHTML = '<div class="empty-state"><h3>Путешествий не найдено</h3></div>';
            return;
        }

        container.innerHTML = travelsToShow.map(travel => this.createTravelCard(travel)).join('');
    }

    getCurrentLocation() {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error('Геолокация не поддерживается'));
                return;
            }

            navigator.geolocation.getCurrentPosition(
                position => {
                    const { latitude, longitude } = position.coords;
                    resolve({ latitude, longitude });
                },
                error => {
                    reject(new Error('Не удалось получить местоположение'));
                }
            );
        });
    }

    reverseGeocode(latitude, longitude) {
        const mockAddresses = [
            "Москва, Россия",
            "Санкт-Петербург, Россия", 
            "Новосибирск, Россия",
            "Екатеринбург, Россия",
            "Нижний Новгород, Россия"
        ];
        return mockAddresses[Math.floor(Math.random() * mockAddresses.length)];
    }

    showSuccessMessage(message) {
        document.querySelectorAll('.success-message, .error-message').forEach(el => el.remove());
        
        const messageEl = document.createElement('div');
        messageEl.className = 'success-message';
        messageEl.textContent = message;
        
        const container = document.querySelector('.page:not(.hidden) .container');
        if (container) {
            container.insertBefore(messageEl, container.firstChild);
            setTimeout(() => messageEl.remove(), 3000);
        }
    }

    showErrorMessage(message) {
        document.querySelectorAll('.success-message, .error-message').forEach(el => el.remove());
        
        const messageEl = document.createElement('div');
        messageEl.className = 'error-message';
        messageEl.textContent = message;
        
        const container = document.querySelector('.page:not(.hidden) .container');
        if (container) {
            container.insertBefore(messageEl, container.firstChild);
            setTimeout(() => messageEl.remove(), 3000);
        }
    }

    setupEventListeners() {
        // Auth form toggles
        const showRegisterBtn = document.getElementById('show-register');
        const showLoginBtn = document.getElementById('show-login');

        if (showRegisterBtn) {
            showRegisterBtn.onclick = (e) => {
                e.preventDefault();
                document.getElementById('login-form').classList.add('hidden');
                document.getElementById('register-form').classList.remove('hidden');
            };
        }

        if (showLoginBtn) {
            showLoginBtn.onclick = (e) => {
                e.preventDefault();
                document.getElementById('register-form').classList.add('hidden');
                document.getElementById('login-form').classList.remove('hidden');
            };
        }

        // Login form
        const loginForm = document.querySelector('#login-form form');
        if (loginForm) {
            loginForm.onsubmit = (e) => {
                e.preventDefault();
                const email = document.getElementById('login-email').value.trim();
                const password = document.getElementById('login-password').value;
                
                console.log('Login attempt:', email, password);
                
                if (this.login(email, password)) {
                    console.log('Login successful');
                } else {
                    console.log('Login failed');
                    this.showErrorMessage('Неверный email или пароль');
                }
            };
        }

        // Register form
        const registerForm = document.querySelector('#register-form form');
        if (registerForm) {
            registerForm.onsubmit = (e) => {
                e.preventDefault();
                const firstName = document.getElementById('register-firstName').value.trim();
                const lastName = document.getElementById('register-lastName').value.trim();
                const email = document.getElementById('register-email').value.trim();
                const password = document.getElementById('register-password').value;
                
                if (this.register(firstName, lastName, email, password)) {
                    // Success
                } else {
                    this.showErrorMessage('Пользователь с таким email уже существует');
                }
            };
        }

        // Navigation buttons
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.onclick = () => this.logout();
        }

        const addTravelBtn = document.getElementById('add-travel-btn');
        if (addTravelBtn) {
            addTravelBtn.onclick = () => this.showPage('add-travel-page');
        }

        const viewAllTravelsBtn = document.getElementById('view-all-travels-btn');
        if (viewAllTravelsBtn) {
            viewAllTravelsBtn.onclick = () => this.showAllTravels();
        }

        // Back buttons
        const backButtons = [
            {id: 'back-to-dashboard', action: () => this.showDashboard()},
            {id: 'back-to-dashboard-2', action: () => this.showDashboard()},
            {id: 'back-to-travels', action: () => this.showAllTravels()},
            {id: 'back-to-detail', action: () => this.showTravelDetail(this.currentTravel.id)}
        ];

        backButtons.forEach(({id, action}) => {
            const btn = document.getElementById(id);
            if (btn) btn.onclick = action;
        });

        // Travel cards
        document.onclick = (e) => {
            const card = e.target.closest('.travel-card');
            if (card) {
                const travelId = parseInt(card.dataset.travelId);
                this.showTravelDetail(travelId);
            }
        };

        // Edit travel
        const editTravelBtn = document.getElementById('edit-travel-btn');
        if (editTravelBtn) {
            editTravelBtn.onclick = () => this.showEditTravelForm();
        }

        // Forms
        const addTravelForm = document.getElementById('add-travel-form');
        if (addTravelForm) {
            addTravelForm.onsubmit = (e) => {
                e.preventDefault();
                this.handleAddTravel(e.target);
            };
        }

        const editTravelForm = document.getElementById('edit-travel-form');
        if (editTravelForm) {
            editTravelForm.onsubmit = (e) => {
                e.preventDefault();
                this.handleEditTravel(e.target);
            };
        }

        // Cancel buttons
        const cancelTravelBtn = document.getElementById('cancel-travel-btn');
        if (cancelTravelBtn) {
            cancelTravelBtn.onclick = () => this.showDashboard();
        }

        const cancelEditBtn = document.getElementById('cancel-edit-btn');
        if (cancelEditBtn) {
            cancelEditBtn.onclick = () => this.showTravelDetail(this.currentTravel.id);
        }

        // Geolocation
        const getLocationBtn = document.getElementById('get-location-btn');
        if (getLocationBtn) {
            getLocationBtn.onclick = async () => {
                try {
                    const location = await this.getCurrentLocation();
                    document.getElementById('travel-latitude').value = location.latitude;
                    document.getElementById('travel-longitude').value = location.longitude;
                    
                    const address = this.reverseGeocode(location.latitude, location.longitude);
                    document.getElementById('travel-address').value = address;
                    
                    this.showSuccessMessage('Местоположение определено успешно!');
                } catch (error) {
                    this.showErrorMessage('Не удалось определить местоположение: ' + error.message);
                }
            };
        }

        // Image preview
        const travelImageInput = document.getElementById('travel-image');
        if (travelImageInput) {
            travelImageInput.oninput = (e) => {
                this.showImagePreview(e.target.value, 'image-preview');
            };
        }

        const editTravelImageInput = document.getElementById('edit-travel-image');
        if (editTravelImageInput) {
            editTravelImageInput.oninput = (e) => {
                this.showImagePreview(e.target.value, 'edit-image-preview');
            };
        }

        // Travel filter
        document.onchange = (e) => {
            if (e.target.name === 'travel-filter') {
                this.renderAllTravels(e.target.value);
            }
        };
    }

    showImagePreview(url, containerId) {
        const container = document.getElementById(containerId);
        if (url) {
            container.innerHTML = `<img src="${url}" alt="Превью" loading="lazy">`;
            container.classList.remove('hidden');
        } else {
            container.classList.add('hidden');
        }
    }

    handleAddTravel(form) {
        const culturalSites = document.getElementById('travel-cultural-sites').value
            .split(',')
            .map(site => site.trim())
            .filter(site => site);

        const travelData = {
            title: document.getElementById('travel-title').value,
            description: document.getElementById('travel-description').value,
            location: {
                coordinates: {
                    latitude: parseFloat(document.getElementById('travel-latitude').value),
                    longitude: parseFloat(document.getElementById('travel-longitude').value)
                },
                address: document.getElementById('travel-address').value
            },
            imageUrl: document.getElementById('travel-image').value,
            cost: {
                amount: parseInt(document.getElementById('travel-cost').value),
                currency: document.getElementById('travel-currency').value
            },
            culturalSites
        };

        this.addTravel(travelData);
        form.reset();
        const imagePreview = document.getElementById('image-preview');
        if (imagePreview) {
            imagePreview.classList.add('hidden');
        }
    }

    handleEditTravel(form) {
        const culturalSites = document.getElementById('edit-travel-cultural-sites').value
            .split(',')
            .map(site => site.trim())
            .filter(site => site);

        const travelData = {
            title: document.getElementById('edit-travel-title').value,
            description: document.getElementById('edit-travel-description').value,
            location: {
                coordinates: {
                    latitude: parseFloat(document.getElementById('edit-travel-latitude').value),
                    longitude: parseFloat(document.getElementById('edit-travel-longitude').value)
                },
                address: document.getElementById('edit-travel-address').value
            },
            imageUrl: document.getElementById('edit-travel-image').value,
            cost: {
                amount: parseInt(document.getElementById('edit-travel-cost').value),
                currency: document.getElementById('edit-travel-currency').value
            },
            culturalSites
        };

        this.updateTravel(this.currentTravel.id, travelData);
    }

    showEditTravelForm() {
        const travel = this.currentTravel;
        
        document.getElementById('edit-travel-title').value = travel.title;
        document.getElementById('edit-travel-description').value = travel.description;
        document.getElementById('edit-travel-latitude').value = travel.location.coordinates.latitude;
        document.getElementById('edit-travel-longitude').value = travel.location.coordinates.longitude;
        document.getElementById('edit-travel-address').value = travel.location.address;
        document.getElementById('edit-travel-image').value = travel.imageUrl;
        document.getElementById('edit-travel-cost').value = travel.cost.amount;
        document.getElementById('edit-travel-currency').value = travel.cost.currency;
        document.getElementById('edit-travel-cultural-sites').value = travel.culturalSites.join(', ');
        
        this.showImagePreview(travel.imageUrl, 'edit-image-preview');
        this.showPage('edit-travel-page');
    }
}

// Initialize app immediately when script loads
function initApp() {
    app = new TravelDiary();
    app.init();
}

// Multiple initialization attempts to ensure app loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// Fallback initialization
setTimeout(initApp, 100);