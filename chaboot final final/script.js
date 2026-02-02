/* ================================
   CHATBOT - LÓGICA PRINCIPAL (script.js)
   ================================ */

// ================================
// 1. INICIALIZACIÓN Y CONFIGURACIÓN
// ================================

const ADMIN_USER = 'Administrador1';
const ADMIN_PASSWORD = 'MCneumaticos2026';
const WHATSAPP_NUMBER = '5493765026029';

// Inicializar datos en localStorage si no existen
function initializeLocalStorage() {
    if (!localStorage.getItem('usuarios')) {
        localStorage.setItem('usuarios', JSON.stringify([]));
    }
    if (!localStorage.getItem('preguntas')) {
        // Cargar preguntas de ejemplo
        const defaultQuestions = [
            {
                id: 1,
                categoria: 'productos',
                pregunta: '¿Qué tipos de neumáticos ofrecen?',
                opciones: [
                    { id: 1, texto: 'Neumáticos de pasajero' },
                    { id: 2, texto: 'Neumáticos de carga' },
                    { id: 3, texto: 'Neumáticos deportivos' },
                    { id: 4, texto: 'Todas las opciones anteriores' }
                ],
                respuestaCorrecta: 4
            },
            {
                id: 2,
                categoria: 'servicios',
                pregunta: '¿Ofrecemos servicio de alineación?',
                opciones: [
                    { id: 1, texto: 'Sí, contamos con equipo de alineación' },
                    { id: 2, texto: 'No, solo vendemos neumáticos' },
                    { id: 3, texto: 'Solo en sucursales especiales' },
                    { id: 4, texto: 'No sé' }
                ],
                respuestaCorrecta: 1
            },
            {
                id: 3,
                categoria: 'horario',
                pregunta: '¿Cuál es nuestro horario de atención?',
                opciones: [
                    { id: 1, texto: 'Lunes a viernes de 8 a 18 hs' },
                    { id: 2, texto: 'Lunes a viernes de 9 a 17 hs' },
                    { id: 3, texto: 'Abierto 24/7' },
                    { id: 4, texto: 'Solo fines de semana' }
                ],
                respuestaCorrecta: 1
            }
        ];
        localStorage.setItem('preguntas', JSON.stringify(defaultQuestions));
    }
    if (!localStorage.getItem('conversaciones')) {
        localStorage.setItem('conversaciones', JSON.stringify({}));
    }
}

// ================================
// 2. FUNCIONES DE UTILIDAD
// ================================

/**
 * Obtener usuario actual del localStorage
 */
function getCurrentUser() {
    return localStorage.getItem('currentUser');
}

/**
 * Establecer usuario actual
 */
function setCurrentUser(username) {
    localStorage.setItem('currentUser', username);
}

/**
 * Limpiar usuario actual
 */
function clearCurrentUser() {
    localStorage.removeItem('currentUser');
}

/**
 * Obtener todos los usuarios
 */
function getAllUsers() {
    return JSON.parse(localStorage.getItem('usuarios') || '[]');
}

/**
 * Obtener todas las preguntas
 */
function getAllQuestions() {
    return JSON.parse(localStorage.getItem('preguntas') || '[]');
}

/**
 * Guardar preguntas
 */
function saveQuestions(questions) {
    localStorage.setItem('preguntas', JSON.stringify(questions));
}

/**
 * Guardar usuarios
 */
function saveUsers(users) {
    localStorage.setItem('usuarios', JSON.stringify(users));
}

/**
 * Validar email básico
 */
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

/**
 * Validar contraseña
 */
function isValidPassword(password) {
    return password.length >= 6;
}

/**
 * Obtener fecha y hora actual formateada
 */
function getCurrentTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
}

/**
 * Hablar con Web Speech API
 */
function speak(text) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'es-ES';
        utterance.rate = 0.9;
        speechSynthesis.speak(utterance);
    }
}

/**
 * Detener síntesis de voz
 */
function stopSpeech() {
    if ('speechSynthesis' in window) {
        speechSynthesis.cancel();
    }
}

/**
 * Iniciar reconocimiento de voz
 */
function startVoiceRecognition(callback) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
        console.warn('Speech Recognition no disponible');
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'es-ES';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
        console.log('Escuchando...');
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        callback(transcript);
    };

    recognition.onerror = (event) => {
        console.error('Error en reconocimiento de voz:', event.error);
    };

    recognition.start();
}

// ================================
// 3. LÓGICA DE AUTENTICACIÓN (index.html)
// ================================

function initAuthPage() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    const togglePasswordButtons = document.querySelectorAll('.toggle-password');

    // Toggle entre Login y Registro
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.dataset.tab;
            
            // Actualizar botones activos
            toggleButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Mostrar/ocultar formularios
            document.querySelectorAll('.auth-form').forEach(form => {
                form.classList.remove('active');
            });
            document.querySelector(`[data-form="${targetTab}"]`).classList.add('active');
        });
    });

    // Toggle de visibilidad de contraseña
    togglePasswordButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.target;
            const input = document.getElementById(targetId);
            const icon = btn.querySelector('i');

            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });

    // Formulario de Login
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const username = document.getElementById('loginUsername').value.trim();
            const password = document.getElementById('loginPassword').value;
            const errorElement = document.getElementById('loginError');
            const successElement = document.getElementById('loginSuccess');

            errorElement.textContent = '';
            successElement.textContent = '';

            // Validación básica
            if (!username || !password) {
                errorElement.textContent = 'Por favor completa todos los campos';
                return;
            }

            // Buscar usuario
            const users = getAllUsers();
            const user = users.find(u => u.username === username && u.password === password);

            if (user) {
                successElement.textContent = '¡Iniciando sesión!';
                setCurrentUser(username);
                setTimeout(() => {
                    window.location.href = 'chat.html';
                }, 500);
            } else {
                errorElement.textContent = 'Usuario o contraseña incorrectos';
            }
        });
    }

    // Formulario de Registro
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const fullName = document.getElementById('fullName').value.trim();
            const username = document.getElementById('registerUsername').value.trim();
            const password = document.getElementById('registerPassword').value;
            const errorElement = document.getElementById('registerError');
            const successElement = document.getElementById('registerSuccess');

            errorElement.textContent = '';
            successElement.textContent = '';

            // Validación
            if (!fullName || !username || !password) {
                errorElement.textContent = 'Por favor completa todos los campos';
                return;
            }

            if (!isValidPassword(password)) {
                errorElement.textContent = 'La contraseña debe tener al menos 6 caracteres';
                return;
            }

            // Verificar usuario único
            const users = getAllUsers();
            if (users.find(u => u.username === username)) {
                errorElement.textContent = 'El usuario ya existe';
                return;
            }

            // Crear nuevo usuario
            const newUser = {
                id: Date.now(),
                fullName,
                username,
                password,
                createdAt: new Date().toISOString()
            };

            users.push(newUser);
            saveUsers(users);

            successElement.textContent = '¡Registro exitoso! Redirigiendo...';
            setTimeout(() => {
                setCurrentUser(username);
                window.location.href = 'chat.html';
            }, 1500);
        });
    }
}

// ================================
// 4. LÓGICA DEL PANEL ADMINISTRADOR (admin.html)
// ================================

function initAdminPage() {
    // Verificar contraseña primero
    const adminLoginForm = document.getElementById('adminLoginForm');
    const adminLoginScreen = document.getElementById('adminLoginScreen');
    const adminPanel = document.getElementById('adminPanel');

    if (adminLoginForm) {
        // Mostrar pantalla de login
        adminLoginScreen.style.display = 'flex';
        adminPanel.style.display = 'none';

        // Toggle de visibilidad de contraseña
        const togglePasswordBtn = document.querySelector('.admin-login-screen .toggle-password');
        if (togglePasswordBtn) {
            togglePasswordBtn.addEventListener('click', () => {
                const input = document.getElementById('adminPassword');
                const icon = togglePasswordBtn.querySelector('i');
                if (input.type === 'password') {
                    input.type = 'text';
                    icon.classList.remove('fa-eye');
                    icon.classList.add('fa-eye-slash');
                } else {
                    input.type = 'password';
                    icon.classList.remove('fa-eye-slash');
                    icon.classList.add('fa-eye');
                }
            });
        }

        adminLoginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const password = document.getElementById('adminPassword').value;
            const errorElement = document.getElementById('adminLoginError');

            errorElement.textContent = '';

            if (password === ADMIN_PASSWORD) {
                // Contraseña correcta
                adminLoginScreen.style.display = 'none';
                adminPanel.style.display = 'flex';
                initAdminPanel();
            } else {
                errorElement.textContent = 'Contraseña incorrecta';
            }
        });
    }
}

function initAdminPanel() {
    const menuItems = document.querySelectorAll('.menu-item');
    const addQuestionForm = document.getElementById('addQuestionForm');
    const addOptionBtn = document.getElementById('addOptionBtn');
    const logoutBtn = document.getElementById('logoutAdminBtn');

    // Navegación del sidebar
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            const section = item.dataset.section;
            
            menuItems.forEach(m => m.classList.remove('active'));
            item.classList.add('active');

            document.querySelectorAll('.admin-section').forEach(s => {
                s.classList.remove('active');
            });
            document.getElementById(section + 'Section').classList.add('active');

            // Cargar datos específicos
            if (section === 'gestionar') {
                loadQuestions();
            } else if (section === 'categorias') {
                loadCategories();
            } else if (section === 'estadisticas') {
                loadStatistics();
            }
        });
    });

    // Agregar opciones dinámicamente
    if (addOptionBtn) {
        addOptionBtn.addEventListener('click', addOptionInput);
    }

    // Inicializar 4 opciones por defecto
    for (let i = 0; i < 4; i++) {
        addOptionInput();
    }

    // Formulario agregar pregunta
    if (addQuestionForm) {
        addQuestionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            saveNewQuestion();
        });
    }

    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
                // Volver a pantalla de login
                document.getElementById('adminLoginScreen').style.display = 'flex';
                document.getElementById('adminPanel').style.display = 'none';
                document.getElementById('adminPassword').value = '';
                document.getElementById('adminLoginError').textContent = '';
            }
        });
    }

    // Buscar preguntas
    const searchInput = document.getElementById('searchQuestions');
    const filterSelect = document.getElementById('filterCategory');

    if (searchInput) {
        searchInput.addEventListener('input', loadQuestions);
    }
    if (filterSelect) {
        filterSelect.addEventListener('change', loadQuestions);
    }
}

function checkAdminAccess() {
    // Ya no es necesario este chequeo - se valida con contraseña
}

function addOptionInput() {
    const container = document.getElementById('optionsContainer');
    const optionIndex = container.children.length + 1;
    
    const optionDiv = document.createElement('div');
    optionDiv.className = 'option-input';
    optionDiv.innerHTML = `
        <label style="min-width: 80px; font-weight: 500;">Opción ${optionIndex}:</label>
        <input 
            type="text" 
            class="option-text" 
            placeholder="Texto de la opción"
            data-option="${optionIndex}"
        >
        ${container.children.length >= 4 ? `<button type="button" class="btn-secondary btn-remove-option">Eliminar</button>` : ''}
    `;
    
    container.appendChild(optionDiv);

    // Actualizar select de respuesta correcta
    updateCorrectAnswerSelect();

    // Eliminar opción
    const removeBtn = optionDiv.querySelector('.btn-remove-option');
    if (removeBtn) {
        removeBtn.addEventListener('click', () => {
            optionDiv.remove();
            updateCorrectAnswerSelect();
        });
    }
}

function updateCorrectAnswerSelect() {
    const container = document.getElementById('optionsContainer');
    const correctSelect = document.getElementById('correctAnswer');
    const options = container.querySelectorAll('.option-input');

    correctSelect.innerHTML = '<option value="">Selecciona la respuesta correcta</option>';

    options.forEach((opt, index) => {
        const optionOption = document.createElement('option');
        optionOption.value = index + 1;
        optionOption.textContent = `Opción ${index + 1}`;
        correctSelect.appendChild(optionOption);
    });
}

function saveNewQuestion() {
    const categoria = document.getElementById('questionCategory').value;
    const pregunta = document.getElementById('questionText').value;
    const respuestaCorrecta = parseInt(document.getElementById('correctAnswer').value);
    const optionInputs = document.querySelectorAll('.option-text');

    const opciones = [];
    optionInputs.forEach((input, index) => {
        if (input.value.trim()) {
            opciones.push({
                id: index + 1,
                texto: input.value.trim()
            });
        }
    });

    // Validar
    const errorElement = document.getElementById('formError');
    const successElement = document.getElementById('formSuccess');

    errorElement.textContent = '';
    successElement.textContent = '';

    if (!categoria || !pregunta || !respuestaCorrecta || opciones.length < 4) {
        errorElement.textContent = 'Por favor completa todos los campos correctamente';
        return;
    }

    // Crear pregunta
    const questions = getAllQuestions();
    const newQuestion = {
        id: Date.now(),
        categoria,
        pregunta,
        opciones,
        respuestaCorrecta
    };

    questions.push(newQuestion);
    saveQuestions(questions);

    successElement.textContent = '¡Pregunta guardada exitosamente!';
    document.getElementById('addQuestionForm').reset();

    // Reinicializar opciones
    const container = document.getElementById('optionsContainer');
    container.innerHTML = '';
    for (let i = 0; i < 4; i++) {
        addOptionInput();
    }

    setTimeout(() => {
        successElement.textContent = '';
    }, 3000);
}

function loadQuestions() {
    const questions = getAllQuestions();
    const searchValue = (document.getElementById('searchQuestions')?.value || '').toLowerCase();
    const filterCategory = document.getElementById('filterCategory')?.value || '';

    let filtered = questions.filter(q => {
        const matchesSearch = q.pregunta.toLowerCase().includes(searchValue);
        const matchesCategory = !filterCategory || q.categoria === filterCategory;
        return matchesSearch && matchesCategory;
    });

    const table = document.getElementById('questionsTable');
    
    if (filtered.length === 0) {
        table.innerHTML = '<p style="text-align: center; padding: 2rem;">No hay preguntas</p>';
        return;
    }

    let html = `
        <table>
            <thead>
                <tr>
                    <th>Categoría</th>
                    <th>Pregunta</th>
                    <th>Opciones</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
    `;

    filtered.forEach(q => {
        html += `
            <tr>
                <td><span style="background: var(--primary-light); color: white; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.85rem;">${q.categoria}</span></td>
                <td>${q.pregunta}</td>
                <td>${q.opciones.length}</td>
                <td class="table-actions">
                    <button class="btn-small btn-delete" onclick="deleteQuestion(${q.id})">
                        <i class="fas fa-trash"></i> Eliminar
                    </button>
                </td>
            </tr>
        `;
    });

    html += '</tbody></table>';
    table.innerHTML = html;
}

function deleteQuestion(questionId) {
    const modal = document.getElementById('deleteModal');
    modal.classList.add('active');

    const confirmBtn = document.getElementById('confirmDeleteBtn');
    const cancelBtn = document.getElementById('cancelDeleteBtn');

    const handleConfirm = () => {
        const questions = getAllQuestions();
        const filtered = questions.filter(q => q.id !== questionId);
        saveQuestions(filtered);
        modal.classList.remove('active');
        loadQuestions();
        confirmBtn.removeEventListener('click', handleConfirm);
        cancelBtn.removeEventListener('click', handleCancel);
    };

    const handleCancel = () => {
        modal.classList.remove('active');
        confirmBtn.removeEventListener('click', handleConfirm);
        cancelBtn.removeEventListener('click', handleCancel);
    };

    confirmBtn.addEventListener('click', handleConfirm);
    cancelBtn.addEventListener('click', handleCancel);
}

function loadCategories() {
    const categories = [
        { name: 'productos', icon: 'fa-boxes', label: 'Productos' },
        { name: 'servicios', icon: 'fa-wrench', label: 'Servicios' },
        { name: 'horario', icon: 'fa-clock', label: 'Horario' },
        { name: 'ubicacion', icon: 'fa-map-marker-alt', label: 'Ubicación' },
        { name: 'contacto', icon: 'fa-phone', label: 'Contacto' },
        { name: 'garantia', icon: 'fa-shield-alt', label: 'Garantía' }
    ];

    const questions = getAllQuestions();
    const grid = document.getElementById('categoriesGrid');
    
    grid.innerHTML = categories.map(cat => {
        const count = questions.filter(q => q.categoria === cat.name).length;
        return `
            <div class="category-card">
                <i class="fas ${cat.icon}" style="font-size: 2rem; margin-bottom: 0.5rem;"></i>
                <h3>${cat.label}</h3>
                <p>${count} pregunta${count !== 1 ? 's' : ''}</p>
            </div>
        `;
    }).join('');
}

function loadStatistics() {
    const questions = getAllQuestions();
    const users = getAllUsers();
    const conversaciones = JSON.parse(localStorage.getItem('conversaciones') || '{}');

    document.getElementById('totalQuestions').textContent = questions.length;
    document.getElementById('totalUsers').textContent = users.length;
    document.getElementById('totalChats').textContent = Object.keys(conversaciones).length;
    document.getElementById('totalCategories').textContent = 6;

    // Preguntas por categoría
    const categories = ['productos', 'servicios', 'horario', 'ubicacion', 'contacto', 'garantia'];
    const categoryLabels = {
        productos: 'Productos',
        servicios: 'Servicios',
        horario: 'Horario',
        ubicacion: 'Ubicación',
        contacto: 'Contacto',
        garantia: 'Garantía'
    };

    const statsDiv = document.getElementById('categoryStats');
    statsDiv.innerHTML = categories.map(cat => {
        const count = questions.filter(q => q.categoria === cat).length;
        return `
            <div class="category-stat-item">
                <span class="category-stat-name">${categoryLabels[cat]}</span>
                <span class="category-stat-count">${count}</span>
            </div>
        `;
    }).join('');
}

// ================================
// 5. LÓGICA DEL ASISTENTE (chat.html)
// ================================

let currentConversation = [];
let userConsultations = [];
let voiceEnabled = false;
let categoryLabels = {
    productos: 'Productos',
    servicios: 'Servicios',
    horario: 'Horario de Atención',
    ubicacion: 'Ubicación',
    contacto: 'Contacto',
    garantia: 'Garantía'
};

const categoryInfo = {
    productos: 'Contamos con una amplia variedad de neumáticos para todos los tipos de vehículos: pasajero, carga, comerciales y deportivos. Disponemos de las mejores marcas del mercado con garantía de calidad.',
    servicios: 'Ofrecemos servicios de alineación, balanceo, cambio de neumáticos, reparación y mantenimiento. Nuestro equipo técnico está disponible para atender todas tus necesidades.',
    horario: 'Nuestro horario de atención es: Lunes a Viernes de 8:00 a 18:00 horas. Sábados de 9:00 a 13:00 horas. Domingos y feriados: Cerrado.',
    ubicacion: 'Nos encuentras en la Avenida Principal 1234, Corrientes, Argentina. Estacionamiento disponible. Puedes llamarnos o visitarnos en cualquier momento durante el horario de atención.',
    contacto: 'Puedes contactarnos por teléfono al +54 9 3765 026029, por email a info@mcneumaticos.com o visitando nuestro local. También estamos disponibles en WhatsApp para consultas rápidas.',
    garantia: 'Todos nuestros neumáticos cuentan con garantía de calidad. Ofrecemos cobertura por defectos de fabricación y pinchazo cero. Consulta las condiciones específicas de garantía para cada producto.'
};

function initChatPage() {
    const currentUser = getCurrentUser();

    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    // Actualizar saludo
    document.getElementById('userGreeting').textContent = `Hola, ${currentUser}`;

    // Botones de control
    const logoutBtn = document.getElementById('logoutBtn');
    const whatsappBtn = document.getElementById('whatsappBtn');

    logoutBtn.addEventListener('click', logout);

    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', sendViaWhatsApp);
    }

    // Iniciar asistente
    startAssistant();
}

function startAssistant() {
    const chatMessages = document.getElementById('chatMessages');
    currentConversation = [];
    userConsultations = [];

    // Mensaje de bienvenida
    const welcomeMessage = `¡Hola! 👋 Bienvenido a MC Neumáticos. Soy tu asistente virtual y estoy aquí para ayudarte con información sobre nuestros productos, servicios, horarios y más. ¿Qué necesitas saber?`;

    addMessage('bot', welcomeMessage);
    currentConversation.push({ sender: 'bot', mensaje: welcomeMessage, timestamp: getCurrentTime() });

    // Hablar bienvenida
    if (voiceEnabled) {
        speak(welcomeMessage);
    }

    // Mostrar categorías como opciones
    showMainMenu();
}

function showMainMenu() {
    const categories = [
        { id: 'productos', label: 'Productos', icon: 'fa-boxes' },
        { id: 'servicios', label: 'Servicios', icon: 'fa-wrench' },
        { id: 'horario', label: 'Horario de Atención', icon: 'fa-clock' },
        { id: 'ubicacion', label: 'Ubicación', icon: 'fa-map-marker-alt' },
        { id: 'contacto', label: 'Contacto', icon: 'fa-phone' },
        { id: 'garantia', label: 'Garantía', icon: 'fa-shield-alt' }
    ];

    const optionsDiv = document.getElementById('chatOptions');
    optionsDiv.innerHTML = '';
    optionsDiv.style.display = 'flex';

    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = 'option-button';
        btn.innerHTML = `<i class="fas ${cat.icon}"></i> ${cat.label}`;
        btn.addEventListener('click', () => selectOption(cat.id));
        optionsDiv.appendChild(btn);
    });
}

function selectOption(category) {
    // Mensaje del usuario
    addMessage('user', categoryLabels[category]);
    currentConversation.push({
        sender: 'user',
        mensaje: categoryLabels[category],
        timestamp: getCurrentTime()
    });

    // Guardar consulta
    userConsultations.push(categoryLabels[category]);

    // Ocultar opciones
    document.getElementById('chatOptions').style.display = 'none';

    // Mostrar información
    setTimeout(() => {
        showCategoryInfo(category);
    }, 500);
}

function showCategoryInfo(category) {
    const info = categoryInfo[category];
    
    // Mensaje del asistente
    addMessage('bot', info);
    currentConversation.push({
        sender: 'bot',
        mensaje: info,
        timestamp: getCurrentTime()
    });

    if (voiceEnabled) {
        speak(info);
    }

    // Mostrar sección de información con botón de volver
    setTimeout(() => {
        showBackMenuButton();
    }, 800);
}

function showBackMenuButton() {
    const optionsDiv = document.getElementById('chatOptions');
    optionsDiv.innerHTML = '';
    optionsDiv.style.display = 'flex';
    optionsDiv.flexDirection = 'column';

    // Botón volver al menú
    const backBtn = document.createElement('button');
    backBtn.className = 'option-button btn-back-to-menu';
    backBtn.innerHTML = '<i class="fas fa-arrow-left"></i> Volver al Menú Principal';
    backBtn.addEventListener('click', () => {
        optionsDiv.innerHTML = '';
        optionsDiv.style.display = 'none';
        
        const botMsg = 'Excelente. ¿Hay algo más en lo que pueda ayudarte?';
        addMessage('bot', botMsg);
        currentConversation.push({
            sender: 'bot',
            mensaje: botMsg,
            timestamp: getCurrentTime()
        });
        
        if (voiceEnabled) {
            speak(botMsg);
        }

        setTimeout(() => {
            showMainMenu();
        }, 1000);
    });

    optionsDiv.appendChild(backBtn);

    // Botón finalizar chat
    const finishBtn = document.createElement('button');
    finishBtn.className = 'option-button btn-finish-chat';
    finishBtn.innerHTML = '<i class="fas fa-check-circle"></i> Finalizar y Enviar por WhatsApp';
    finishBtn.addEventListener('click', () => {
        endAssistant();
    });

    optionsDiv.appendChild(finishBtn);
}

function endAssistant() {
    const chatOptions = document.getElementById('chatOptions');
    const whatsappSection = document.getElementById('whatsappSection');

    chatOptions.style.display = 'none';

    const finalMessage = `¡Gracias por usar nuestro asistente! Tienes todas tus consultas listas para compartir. 📲`;

    addMessage('bot', finalMessage);
    currentConversation.push({
        sender: 'bot',
        mensaje: finalMessage,
        timestamp: getCurrentTime()
    });

    if (voiceEnabled) {
        speak(finalMessage);
    }

    // Mostrar botón de WhatsApp
    setTimeout(() => {
        whatsappSection.style.display = 'block';
    }, 800);

    // Guardar conversación
    saveConversation();
}

function addMessage(sender, text) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = text;
    
    const timestampDiv = document.createElement('div');
    timestampDiv.className = 'message-timestamp';
    timestampDiv.textContent = getCurrentTime();
    
    messageDiv.appendChild(contentDiv);
    messageDiv.appendChild(timestampDiv);
    
    chatMessages.appendChild(messageDiv);
    
    // Auto-scroll al final (mejorado para móviles)
    setTimeout(() => {
        chatMessages.scrollTop = chatMessages.scrollHeight;
        // Extra scroll para móviles
        if (window.innerWidth <= 768) {
            chatMessages.scrollTop = chatMessages.scrollHeight + 100;
        }
    }, 100);
}

function toggleVoice() {
    const btn = document.getElementById('voiceToggleBtn');
    const indicator = document.getElementById('voiceIndicator');

    voiceEnabled = !voiceEnabled;
    btn.classList.toggle('active');

    if (voiceEnabled) {
        btn.innerHTML = '<i class="fas fa-microphone-alt"></i> Voz Activa';
        indicator.classList.add('active');
    } else {
        btn.innerHTML = '<i class="fas fa-microphone-alt"></i> Voz Inactiva';
        indicator.classList.remove('active');
        stopSpeech();
    }
}

function saveConversation() {
    const currentUser = getCurrentUser();
    const conversaciones = JSON.parse(localStorage.getItem('conversaciones') || '{}');

    if (!conversaciones[currentUser]) {
        conversaciones[currentUser] = [];
    }

    conversaciones[currentUser].push({
        id: Date.now(),
        fecha: new Date().toLocaleString('es-ES'),
        conversacion: currentConversation,
        consultasRealizadas: userConsultations
    });

    localStorage.setItem('conversaciones', JSON.stringify(conversaciones));
}

function sendViaWhatsApp() {
    const currentUser = getCurrentUser();

    // Crear resumen simple: solo los temas/opsiones que seleccionó el usuario
    let summary = `Consulta - MC Neumáticos\n`;
    summary += `Usuario: ${currentUser}\n`;
    summary += `Fecha: ${new Date().toLocaleString('es-ES')}\n\n`;
    summary += `Temas seleccionados:\n`;

    // Usar solo valores únicos en orden
    const unique = [...new Set(userConsultations)];
    if (unique.length === 0) {
        summary += `- Ningún tema seleccionado\n`;
    } else {
        unique.forEach((c, i) => {
            summary += `${i + 1}. ${c}\n`;
        });
    }

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summary)}`;
    window.open(whatsappUrl, '_blank');
}

function logout() {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        clearCurrentUser();
        window.location.href = 'index.html';
    }
}

// ================================
// 6. INICIALIZACIÓN GLOBAL
// ================================

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar localStorage
    initializeLocalStorage();

    // Detectar página actual e inicializar
    const currentPage = window.location.pathname;

    if (currentPage.includes('index.html') || currentPage.endsWith('/')) {
        initAuthPage();
    } else if (currentPage.includes('admin.html')) {
        initAdminPage();
    } else if (currentPage.includes('chat.html')) {
        initChatPage();
    }
});

// Prevent context menu para seguridad básica (opcional)
// document.addEventListener('contextmenu', (e) => e.preventDefault());
