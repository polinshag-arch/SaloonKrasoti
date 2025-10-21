// ============================================
// ПОДКЛЮЧЕНИЕ SUPABASE
// ============================================

// Импортируем Supabase из CDN (подключается через script tag в HTML)
const SUPABASE_URL = 'https://reahutrbuflghauodrvu.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJlYWh1dHJidWZsZ2hhdW9kcnZ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEwMjg4MzIsImV4cCI6MjA3NjYwNDgzMn0.07CQSNPOi1cZlLbT9xPrHufh-hzLPB_6NsEOX6ccomc';

// Инициализация клиента Supabase
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ============================================
// ФУНКЦИИ ДЛЯ РАБОТЫ С УСЛУГАМИ
// ============================================

/**
 * Получает список услуг из таблицы 'services' в Supabase
 * Поля таблицы: name, category, description, price, duration, image_url
 */
async function getServices() {
  try {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('name', { ascending: true });

    if (error) {
      console.error('Ошибка при получении услуг:', error);
      return [];
    }

    return data || [];
  } catch (err) {
    console.error('Ошибка при запросе к базе данных:', err);
    return [];
  }
}

/**
 * Получает изображение для категории услуги
 * @param {string} category - категория услуги
 * @returns {string} URL изображения
 */
function getCategoryImage(category) {
  const images = {
    'Косметология': 'https://i.pinimg.com/736x/31/3f/f3/313ff307ff3756b43d90cb7341f99885.jpg',
    'Парикмахерские услуги': 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=60',
    'Массаж': 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=60',
    'Ногтевой сервис': 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=60',
    'Маникюр': 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=60',
    'Педикюр': 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=800&q=60',
  };
  
  return images[category] || 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=60';
}

/**
 * Создает HTML-карточку для услуги
 * @param {Object} service - объект с данными услуги
 * @returns {string} HTML-разметка карточки
 */
function createServiceCard(service) {
  const { id, name, category, description, price, duration, image_url, photo_url, image, photo } = service;
  
  // Получаем изображение: сначала из базы, потом по категории
  const imageUrl = image_url || photo_url || image || photo || getCategoryImage(category);
  
  // Форматируем цену
  const formattedPrice = price ? `${price.toLocaleString('ru-RU')} ₽` : 'Цена по запросу';
  
  // Форматируем длительность
  const formattedDuration = duration ? `⏱ ${duration}` : '';
  
  // Кнопка всегда активна
  const buttonHTML = `<button class="btn btn-pink w-100 select-service-btn" 
       data-service-id="${id}" 
       data-service-name="${name}" 
       data-service-price="${price}"
       data-service-duration="${duration || ''}">
       Записаться
     </button>`;
  
  return `
    <div class="col-md-6 col-lg-4">
      <div class="card h-100 shadow-sm service-card">
        <img src="${imageUrl}" class="card-img-top" alt="${name}" style="height: 250px; object-fit: cover;" onerror="this.src='https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=60'">
        <div class="card-body d-flex flex-column">
          <span class="badge bg-secondary mb-2 align-self-start">${category || 'Услуга'}</span>
          <h3 class="card-title h5 text-gold">${name}</h3>
          <p class="card-text small flex-grow-1">${description || 'Профессиональная услуга нашего салона'}</p>
          <div class="mt-auto">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <p class="fw-bold text-pink mb-0 fs-5">${formattedPrice}</p>
              ${formattedDuration ? `<small class="text-muted">${formattedDuration}</small>` : ''}
            </div>
            ${buttonHTML}
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Тестовые данные услуг (используются, если база данных пустая)
 */
function getDefaultServices() {
  return [
    {
      name: 'Женская стрижка',
      category: 'Парикмахерские услуги',
      description: 'Современная женская стрижка любой сложности',
      price: 1500
    },
    {
      name: 'Маникюр с покрытием гель-лак',
      category: 'Ногтевой сервис',
      description: 'Профессиональный маникюр с долговременным покрытием',
      price: 1200
    },
    {
      name: 'Уход за лицом',
      category: 'Косметология',
      description: 'Комплексный уход: очищение, увлажнение и питание кожи',
      price: 2500
    },
    {
      name: 'Расслабляющий массаж',
      category: 'Массаж',
      description: 'Снятие напряжения и улучшение общего состояния',
      price: 2000
    }
  ];
}

/**
 * Отображает список услуг на странице
 */
async function displayServices() {
  const serviceListContainer = document.getElementById('service-list');
  
  if (!serviceListContainer) {
    console.error('Элемент с id="service-list" не найден на странице');
    return;
  }

  // Показываем индикатор загрузки
  serviceListContainer.innerHTML = `
    <div class="col-12 text-center">
      <div class="spinner-border text-pink" role="status">
        <span class="visually-hidden">Загрузка...</span>
      </div>
      <p class="mt-3 text-muted">Загружаем наши услуги...</p>
    </div>
  `;

  // Получаем услуги из базы данных
  let services = await getServices();

  // Если услуг нет в базе, используем тестовые данные
  if (services.length === 0) {
    console.log('⚠️ База данных пуста, используем тестовые данные');
    services = getDefaultServices();
  }

  console.log(`✅ Загружено услуг: ${services.length}`);

  // Создаем карточки для каждой услуги
  const serviceCards = services.map(service => createServiceCard(service)).join('');
  serviceListContainer.innerHTML = serviceCards;

  // Добавляем обработчики событий для кнопок "Записаться"
  addServiceSelectionHandlers();
}

/**
 * Добавляет обработчики событий для кнопок записи на услугу
 */
function addServiceSelectionHandlers() {
  const selectButtons = document.querySelectorAll('.select-service-btn');
  
  selectButtons.forEach(button => {
    button.addEventListener('click', function() {
      const serviceId = this.getAttribute('data-service-id');
      const serviceName = this.getAttribute('data-service-name');
      const servicePrice = this.getAttribute('data-service-price');
      const serviceDuration = this.getAttribute('data-service-duration');
      handleServiceSelection(serviceName, servicePrice, serviceId, serviceDuration);
    });
  });
}

/**
 * Обрабатывает выбор услуги и открывает модальное окно бронирования
 * @param {string} serviceName - название выбранной услуги
 * @param {string} servicePrice - цена услуги
 * @param {string} serviceId - ID услуги
 * @param {string} serviceDuration - длительность услуги
 */
function handleServiceSelection(serviceName, servicePrice, serviceId, serviceDuration) {
  // Сохраняем информацию о выбранной услуге
  window.currentBookingService = {
    id: serviceId,
    name: serviceName,
    price: servicePrice,
    duration: serviceDuration
  };
  
  // Отображаем информацию об услуге в модальном окне
  const serviceInfoContainer = document.getElementById('selectedServiceInfo');
  const priceText = servicePrice ? `${parseInt(servicePrice).toLocaleString('ru-RU')} ₽` : 'Цена по запросу';
  const durationText = serviceDuration ? `⏱ ${serviceDuration}` : '';
  
  serviceInfoContainer.innerHTML = `
    <h6 class="text-gold mb-2">${serviceName}</h6>
    <div class="d-flex justify-content-between">
      <span class="fw-bold text-pink">${priceText}</span>
      ${durationText ? `<span class="text-muted small">${durationText}</span>` : ''}
    </div>
  `;
  
  // Очищаем форму
  document.getElementById('bookingForm').reset();
  document.getElementById('bookingForm').classList.remove('was-validated');
  
  // Открываем модальное окно
  const modal = new bootstrap.Modal(document.getElementById('bookingModal'));
  modal.show();
  
  console.log(`Открыто окно записи на услугу: ${serviceName}`);
}

// ============================================
// ФУНКЦИИ ДЛЯ РАБОТЫ С БРОНИРОВАНИЕМ
// ============================================

/**
 * Валидация формы бронирования
 * @returns {Object} объект с результатом валидации и данными
 */
function validateBookingForm() {
  const form = document.getElementById('bookingForm');
  const clientName = document.getElementById('clientName').value.trim();
  const clientEmail = document.getElementById('clientEmail').value.trim();
  const clientPhone = document.getElementById('clientPhone').value.trim();
  const preferredDate = document.getElementById('preferredDate').value;

  const errors = [];

  // Валидация имени
  if (!clientName || clientName.length < 2) {
    errors.push('Имя должно содержать минимум 2 символа');
    document.getElementById('clientName').classList.add('is-invalid');
  } else {
    document.getElementById('clientName').classList.remove('is-invalid');
  }

  // Валидация email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!clientEmail || !emailRegex.test(clientEmail)) {
    errors.push('Введите корректный email адрес');
    document.getElementById('clientEmail').classList.add('is-invalid');
  } else {
    document.getElementById('clientEmail').classList.remove('is-invalid');
  }

  // Валидация телефона (если заполнен)
  if (clientPhone) {
    const phoneRegex = /^[\d\s\+\-\(\)]+$/;
    if (!phoneRegex.test(clientPhone)) {
      errors.push('Телефон должен содержать только цифры и знаки + - ( )');
      document.getElementById('clientPhone').classList.add('is-invalid');
    } else {
      document.getElementById('clientPhone').classList.remove('is-invalid');
    }
  } else {
    document.getElementById('clientPhone').classList.remove('is-invalid');
  }

  // Валидация даты
  if (!preferredDate) {
    errors.push('Выберите дату и время записи');
    document.getElementById('preferredDate').classList.add('is-invalid');
  } else {
    const selectedDate = new Date(preferredDate);
    const now = new Date();
    if (selectedDate < now) {
      errors.push('Дата записи не может быть в прошлом');
      document.getElementById('preferredDate').classList.add('is-invalid');
    } else {
      document.getElementById('preferredDate').classList.remove('is-invalid');
    }
  }

  return {
    isValid: errors.length === 0,
    errors: errors,
    data: {
      clientName,
      clientEmail,
      clientPhone,
      preferredDate
    }
  };
}

/**
 * Проверяет, не записан ли пользователь уже на эту услугу
 * @param {string} email - email клиента
 * @param {string} serviceId - ID услуги
 * @returns {Promise<boolean>}
 */
async function checkExistingBooking(email, serviceId) {
  try {
    const { data, error } = await supabase
      .from('bookings')
      .select('id')
      .eq('client_email', email)
      .eq('service_id', serviceId)
      .limit(1);

    if (error) {
      console.error('Ошибка при проверке существующих записей:', error);
      return false;
    }

    return data && data.length > 0;
  } catch (err) {
    console.error('Ошибка при проверке записей:', err);
    return false;
  }
}

/**
 * Сохраняет запись в таблицу bookings в Supabase
 * @param {Object} bookingData - данные бронирования
 * @returns {Promise<Object>}
 */
async function saveBooking(bookingData) {
  try {
    const { data, error } = await supabase
      .from('bookings')
      .insert([
        {
          service_id: bookingData.serviceId,
          service_name: bookingData.serviceName,
          client_name: bookingData.clientName,
          client_email: bookingData.clientEmail,
          client_phone: bookingData.clientPhone || null,
          preferred_date: bookingData.preferredDate
        }
      ])
      .select();

    if (error) {
      console.error('Ошибка при сохранении записи:', error);
      return { success: false, error: error.message };
    }

    console.log('✅ Запись успешно сохранена:', data);
    return { success: true, data: data };
  } catch (err) {
    console.error('Ошибка при сохранении:', err);
    return { success: false, error: err.message };
  }
}

/**
 * Показывает уведомление пользователю
 * @param {string} message - текст сообщения
 * @param {string} type - тип уведомления (success, error, info, warning)
 */
function showNotification(message, type = 'success') {
  // Создаем контейнер для уведомлений, если его нет
  let notificationContainer = document.getElementById('notification-container');
  if (!notificationContainer) {
    notificationContainer = document.createElement('div');
    notificationContainer.id = 'notification-container';
    notificationContainer.style.cssText = `
      position: fixed;
      top: 80px;
      right: 20px;
      z-index: 9999;
      max-width: 400px;
    `;
    document.body.appendChild(notificationContainer);
  }

  // Определяем цвет и иконку по типу
  const typeConfig = {
    success: { bg: 'bg-success', icon: '✓' },
    error: { bg: 'bg-danger', icon: '✕' },
    info: { bg: 'bg-info', icon: 'ℹ' },
    warning: { bg: 'bg-warning', icon: '⚠' }
  };

  const config = typeConfig[type] || typeConfig.info;

  // Создаем уведомление
  const notification = document.createElement('div');
  notification.className = `alert ${config.bg} text-white alert-dismissible fade show shadow-lg`;
  notification.innerHTML = `
    <strong>${config.icon}</strong> ${message}
    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="alert"></button>
  `;

  notificationContainer.appendChild(notification);

  // Автоматически удаляем через 5 секунд
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  }, 5000);
}

/**
 * Обрабатывает подтверждение записи
 */
async function handleBookingConfirmation() {
  // Валидация формы
  const validation = validateBookingForm();
  
  if (!validation.isValid) {
    showNotification(validation.errors.join('<br>'), 'error');
    return;
  }

  const { clientName, clientEmail, clientPhone, preferredDate } = validation.data;
  const service = window.currentBookingService;

  if (!service) {
    showNotification('Ошибка: услуга не выбрана', 'error');
    return;
  }

  // Блокируем кнопку на время обработки
  const confirmBtn = document.getElementById('confirmBookingBtn');
  const originalText = confirmBtn.textContent;
  confirmBtn.disabled = true;
  confirmBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Обработка...';

  try {
    // Проверяем существующие записи
    const hasBooking = await checkExistingBooking(clientEmail, service.id);
    
    if (hasBooking) {
      showNotification('Вы уже записаны на эту услугу!', 'warning');
      confirmBtn.disabled = false;
      confirmBtn.textContent = originalText;
      return;
    }

    // Сохраняем запись
    const result = await saveBooking({
      serviceId: service.id,
      serviceName: service.name,
      clientName,
      clientEmail,
      clientPhone,
      preferredDate
    });

    if (result.success) {
      // Закрываем модальное окно
      const modal = bootstrap.Modal.getInstance(document.getElementById('bookingModal'));
      modal.hide();

      // Показываем уведомление
      showNotification(
        `Спасибо, ${clientName}! Вы успешно записались на услугу "${service.name}".<br>Мы свяжемся с вами по email: ${clientEmail}`,
        'success'
      );
    } else {
      showNotification(`Ошибка при сохранении: ${result.error}`, 'error');
    }
  } catch (error) {
    showNotification('Произошла ошибка. Попробуйте позже.', 'error');
    console.error('Ошибка при бронировании:', error);
  } finally {
    confirmBtn.disabled = false;
    confirmBtn.textContent = originalText;
  }
}

// ============================================
// ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ СТРАНИЦЫ
// ============================================

/**
 * Инициализация приложения
 */
async function initApp() {
  console.log('🎨 BelleVie - Салон красоты');
  console.log('✅ Supabase подключен');
  console.log('🔗 URL:', SUPABASE_URL);
  
  // Проверяем подключение к Supabase и выводим данные
  try {
    const { data, error } = await supabase.from('services').select('*');
    if (error) {
      console.error('❌ Ошибка подключения к Supabase:', error);
      console.log('📋 Проверьте, что таблица "services" существует в вашей базе данных');
    } else {
      console.log('✅ Данные из Supabase:', data);
      console.log(`📊 Найдено услуг в базе: ${data?.length || 0}`);
    }
  } catch (err) {
    console.error('❌ Ошибка:', err);
  }
  
  // Загружаем и отображаем услуги
  displayServices();
  
  // Инициализируем обработчик кнопки подтверждения записи
  const confirmBookingBtn = document.getElementById('confirmBookingBtn');
  if (confirmBookingBtn) {
    confirmBookingBtn.addEventListener('click', handleBookingConfirmation);
    console.log('✅ Обработчик кнопки записи инициализирован');
  }
  
  // Проверяем, есть ли сохраненный выбор услуги
  const selectedService = localStorage.getItem('selectedService');
  if (selectedService) {
    const selectedPrice = localStorage.getItem('selectedServicePrice');
    console.log(`Ранее была выбрана услуга: ${selectedService} (${selectedPrice} ₽)`);
  }
}

// Запускаем инициализацию после полной загрузки DOM
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// ============================================
// ДОПОЛНИТЕЛЬНЫЕ УТИЛИТЫ
// ============================================

/**
 * Очищает сохраненный выбор услуги
 */
function clearServiceSelection() {
  localStorage.removeItem('selectedService');
  localStorage.removeItem('selectedServicePrice');
  console.log('Выбор услуги очищен');
}

// Экспортируем функции для использования в консоли (для отладки)
window.belleVie = {
  getServices,
  displayServices,
  clearServiceSelection,
  getCats,
  displayCats,
  handleBookingConfirmation,
  validateBookingForm,
  checkExistingBooking,
  saveBooking,
  showNotification,
  supabase
};

// ============================================
// ФУНКЦИИ ДЛЯ РАБОТЫ С КОШКАМИ
// ============================================

/**
 * Получает список кошек из таблицы 'cats' в Supabase
 * Поля таблицы: name, breed, description, image_url
 */
async function getCats() {
  try {
    const { data, error } = await supabase
      .from('cats')
      .select('*')
      .order('name', { ascending: true });

    if (error) {
      console.error('Ошибка при получении кошек:', error);
      return [];
    }

    console.log('🐱 Получено кошек из базы:', data?.length || 0);
    return data || [];
  } catch (err) {
    console.error('Ошибка при запросе к базе данных:', err);
    return [];
  }
}

/**
 * Создает HTML-карточку для кошки
 * @param {Object} cat - объект с данными кошки
 * @returns {string} HTML-разметка карточки
 */
function createCatCard(cat) {
  const { name, breed, description, image_url } = cat;
  
  // Используем placeholder изображение, если image_url отсутствует
  const imageUrl = image_url || 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=60';
  
  return `
    <div class="col-md-6 col-lg-4">
      <div class="card h-100 shadow-sm cat-card">
        <img src="${imageUrl}" class="card-img-top" alt="${name}" style="height: 250px; object-fit: cover;" onerror="this.src='https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=60'">
        <div class="card-body d-flex flex-column">
          <h3 class="card-title h5 text-gold">${name}</h3>
          <p class="text-muted small mb-2"><strong>Порода:</strong> ${breed || 'Не указана'}</p>
          <p class="card-text small flex-grow-1">${description || 'Милая кошечка ищет дом'}</p>
          <button class="btn btn-pink w-100 select-cat-btn" data-cat-name="${name}">
            Выбрать
          </button>
        </div>
      </div>
    </div>
  `;
}

/**
 * Отображает список кошек на странице
 */
async function displayCats() {
  const catListContainer = document.getElementById('cat-list');
  
  if (!catListContainer) {
    console.error('Элемент с id="cat-list" не найден на странице');
    return;
  }

  // Показываем индикатор загрузки
  catListContainer.innerHTML = `
    <div class="col-12 text-center">
      <div class="spinner-border text-pink" role="status">
        <span class="visually-hidden">Загрузка...</span>
      </div>
      <p class="mt-3 text-muted">Загружаем кошек...</p>
    </div>
  `;

  // Получаем кошек из базы данных
  const cats = await getCats();

  // Если кошек нет, показываем сообщение
  if (cats.length === 0) {
    catListContainer.innerHTML = `
      <div class="col-12 text-center">
        <p class="text-muted">Пока нет доступных кошек. Скоро они появятся!</p>
      </div>
    `;
    return;
  }

  console.log(`✅ Отображаем кошек: ${cats.length}`);

  // Создаем карточки для каждой кошки
  const catCards = cats.map(cat => createCatCard(cat)).join('');
  catListContainer.innerHTML = catCards;

  // Добавляем обработчики событий для кнопок "Выбрать"
  addCatSelectionHandlers();
}

/**
 * Добавляет обработчики событий для кнопок выбора кошки
 */
function addCatSelectionHandlers() {
  const selectButtons = document.querySelectorAll('.select-cat-btn');
  
  selectButtons.forEach(button => {
    button.addEventListener('click', function() {
      const catName = this.getAttribute('data-cat-name');
      handleCatSelection(catName);
    });
  });
}

/**
 * Обрабатывает выбор кошки
 * @param {string} catName - имя выбранной кошки
 */
function handleCatSelection(catName) {
  // Сохраняем выбранную кошку в localStorage
  localStorage.setItem('selectedCat', catName);
  
  // Показываем уведомление
  alert(`Вы выбрали кошку: ${catName}\n\nСпасибо за ваш выбор! 🐱`);
  
  console.log(`Выбрана кошка: ${catName}`);
}

/**
 * Очищает сохраненный выбор кошки
 */
function clearCatSelection() {
  localStorage.removeItem('selectedCat');
  console.log('Выбор кошки очищен');
}
