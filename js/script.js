// ASIDE MENU
	const menu = document.getElementById('asideMenu');
	const openBtn = document.getElementById('mobileMenuBtn');
	const closeBtn = document.querySelector('.aside-menu__close');
	const wrapper = document.querySelector('.aside-menu__wrapper');

	function closeMenu() {
			menu.classList.remove('active');
			document.body.style.overflow = '';
	}

	function openMenu() {
			menu.classList.add('active');
			document.body.style.overflow = 'hidden';
	}

	// Открытие по кнопке "Меню"
	if (openBtn) {
			openBtn.addEventListener('click', openMenu);
	}

	// Закрытие по крестику
	if (closeBtn) {
			closeBtn.addEventListener('click', closeMenu);
	}

	// Закрытие при клике на фон (wrapper)
	if (wrapper) {
			wrapper.addEventListener('click', (e) => {
					if (e.target === wrapper) {
							closeMenu();
					}
			});
	}

	// Закрытие по клавише Escape
	document.addEventListener('keydown', (e) => {
			if (e.key === 'Escape' && menu.classList.contains('active')) {
					closeMenu();
			}
	});

// Обработка кликов по иконкам для открытия подменю
document.querySelectorAll('.aside-menu__item-icon').forEach(icon => {
		icon.addEventListener('click', function(e) {
				e.preventDefault();
				e.stopPropagation(); // предотвращаем всплытие к ссылке, если она обёрнута в <a>
				
				const parentLi = this.closest('.has-children');
				if (!parentLi) return;
				
				// Переключаем класс open
				parentLi.classList.toggle('open');
				
				if (parentLi.classList.contains('open')) {
						document.querySelectorAll('.has-children.open').forEach(item => {
								if (item !== parentLi) item.classList.remove('open');
						});
				}
		});
});

// Инициализация hero-слайдера
	const heroSwiper = new Swiper('.hero__slider', {
		loop: true,
		direction: 'vertical',
			effect: 'fade',
			fadeEffect: { crossFade: true },
			speed: 800,
			// autoplay: {
			// 		delay: 5000,
			// 		disableOnInteraction: false,
			// },
			pagination: {
					el: '.hero__pagination',
					clickable: true,
			},
			navigation: {
					nextEl: '.hero__next',
					prevEl: '.hero__prev',
			},
	});

	// Спойлеры для цен в услугах
document.querySelectorAll('.services__spoiler-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const card = btn.closest('.services__card');
        const wrapper = card.querySelector('.services__prices-wrapper');
        const hideBtn = card.querySelector(".services__spoiler-hide");
        if (!wrapper) return;

        const isOpen = btn.classList.contains('is-open');
        if (!isOpen) {
            // открываем
            wrapper.classList.add('is-open');
            btn.classList.add('is-open');
            hideBtn.classList.remove("is-hidden");
        } else {
            // закрываем
            wrapper.classList.remove('is-open');
					btn.classList.remove('is-open');
					hideBtn.classList.add("is-hidden");
					
        }
    });
});

// Инициализация слайдера мастеров
const mastersSwiper = new Swiper('.masters__slider', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    // autoplay: {
    //     delay: 6000,
    //     disableOnInteraction: false,
    // },
    pagination: {
        el: '.masters__pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.masters__next',
        prevEl: '.masters__prev',
    },
    breakpoints: {
        640: {
            slidesPerView: 2,
        },
    },
});

// Инициализация слайдера отзывов
const reviewsSwiper = new Swiper('.reviews__slider', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.reviews__pagination',
        clickable: true,
    },
    breakpoints: {
        768: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
    },
});

// Кнопка "Наверх"
const scrollBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollBtn.classList.add('active');
    } else {
        scrollBtn.classList.remove('active');
    }
});

scrollBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Универсальный попап (одна форма, динамическое содержимое)
const popup = document.getElementById('popup');
const popupContent = document.getElementById('popupContent');
const popupOverlay = document.getElementById('popupOverlay');
const popupClose = document.getElementById('popupClose');

function openPopup(formId, triggerElement) {
    // Всегда используем универсальную форму
    const formTemplate = document.getElementById('universalForm');
    if (!formTemplate) return;
    
    const formClone = formTemplate.cloneNode(true);
    formClone.style.display = 'block';
    
    // Получаем данные из атрибутов кнопки (если есть)
    const formType = triggerElement?.getAttribute('data-form-type') || 'contact';
    const serviceName = triggerElement?.getAttribute('data-service-name') || '';
    const masterName = triggerElement?.getAttribute('data-master-name') || '';
    
    // Устанавливаем скрытые поля
    const hiddenFormType = formClone.querySelector('#formType');
    const hiddenService = formClone.querySelector('#serviceName');
    const hiddenMaster = formClone.querySelector('#masterName');
    if (hiddenFormType) hiddenFormType.value = formType;
    if (hiddenService) hiddenService.value = serviceName;
    if (hiddenMaster) hiddenMaster.value = masterName;
    
    // Меняем заголовок, текст кнопки и placeholder сообщения в зависимости от типа
    const titleElem = formClone.querySelector('#formTitle');
    const submitBtn = formClone.querySelector('#formSubmitBtn');
    const messageField = formClone.querySelector('#formMessage');

    function escapeHtml(str) {
      if (!str) return "";
      return str.replace(/[&<>]/g, function (m) {
        if (m === "&") return "&amp;";
        if (m === "<") return "&lt;";
        if (m === ">") return "&gt;";
        return m;
      });
    }
    
    switch (formType) {
      case "service":
        if (titleElem) {
          const serviceEscaped = escapeHtml(serviceName);
          titleElem.innerHTML = serviceName
            ? `Запись на услугу:<br>${serviceEscaped}`
            : "Запись на услугу";
        }
        if (submitBtn) submitBtn.textContent = "Записаться";
        if (messageField) messageField.placeholder = "Ваши пожелания по услуге";
        break;
      case "master":
        if (titleElem) {
          const masterEscaped = escapeHtml(masterName);
          titleElem.innerHTML = masterName
            ? `Запись к мастеру:<br>${masterEscaped}`
            : "Запись к мастеру";
        }
        if (submitBtn) submitBtn.textContent = "Записаться";
        if (messageField)
          messageField.placeholder = "Ваши пожелания к мастеру";
        break;
      default: // contact
        if (titleElem) titleElem.textContent = "Связаться с нами";
        if (submitBtn) submitBtn.textContent = "Отправить";
        if (messageField) messageField.placeholder = "Сообщение";
    }
    
    popupContent.innerHTML = '';
    popupContent.appendChild(formClone);
    
    const clonedForm = popupContent.querySelector('form');
    if (clonedForm) {
        clonedForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(clonedForm);
            // Преобразуем в объект для отправки
            const data = Object.fromEntries(formData.entries());
            console.log('Отправка формы:', data);
            // Здесь AJAX-запрос на сервер
            alert(`Форма отправлена (тип: ${data.form_type})`);
            closePopup();
        });
    }
    
    popup.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePopup() {
    popup.classList.remove('active');
    document.body.style.overflow = '';
    popupContent.innerHTML = '';
}

popupOverlay.addEventListener('click', closePopup);
popupClose.addEventListener('click', closePopup);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup.classList.contains('active')) closePopup();
});

// Обработка кликов по элементам с data-popup
document.querySelectorAll('[data-popup]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
        // Не важно, какой id передан, всегда используем универсальную форму
        // Но data-popup можно использовать для проверки, если нужно
        openPopup('universalForm', trigger);
    });
});

// Плавная прокрутка и закрытие меню
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (!href || href === '#' || href === '') return;
        
        // пропускаем ссылки, которые не являются якорями на этой же странице
        if (href.indexOf('#') !== 0) return;
        
        const targetId = href.substring(1); // убираем #
        const targetElement = targetId ? document.getElementById(targetId) : null;
        
        if (targetElement) {
            e.preventDefault();
            
            // Закрываем боковое меню (если открыто)
            const menu = document.getElementById('asideMenu');
            if (menu && menu.classList.contains('active')) {
                menu.classList.remove('active');
                document.body.style.overflow = '';
            }
            
            // Вычисляем позицию с учётом высоты фиксированной шапки
            const headerEl = document.querySelector('.header');
            const headerHeight = headerEl ? headerEl.offsetHeight : 80;
            const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
            const offsetPosition = elementPosition - headerHeight;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            
            // Меняем URL без перезагрузки (опционально)
            if (history.pushState) {
                history.pushState(null, null, href);
            }
        }
    });
});