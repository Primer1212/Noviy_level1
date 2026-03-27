document.addEventListener('DOMContentLoaded', () => {
    // === ОБРАБОТКА ФОРМЫ ===
    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Сбрасываем предыдущие сообщения
            formMessage.textContent = '';
            formMessage.className = 'form__message';

            // Меняем текст кнопки во время отправки
            const submitBtn = form.querySelector('.btn--submit');
            const originalBtnText = submitBtn.textContent;
            submitBtn.textContent = 'Отправка...';
            submitBtn.disabled = true;

            const formData = new FormData(form);

            try {
                // Отправка данных на PHP обработчик
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: formData
                });

                const result = await response.json();

                if (result.success) {
                    formMessage.textContent = 'Спасибо! Ваша заявка успешно отправлена. Мы скоро свяжемся с вами.';
                    formMessage.className = 'form__message success show';
                    form.reset();
                } else {
                    formMessage.textContent = result.message || 'Произошла ошибка при отправке.';
                    formMessage.className = 'form__message error show';
                }
            } catch (error) {
                formMessage.textContent = 'Ошибка сети. Пожалуйста, проверьте подключение и попробуйте позже.';
                formMessage.className = 'form__message error show';
            } finally {
                // Возвращаем кнопку в исходное состояние
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
                
                // Убираем сообщение через 5 секунд
                setTimeout(() => {
                    formMessage.classList.remove('show');
                }, 5000);
            }
        });
    }

    // === БУРГЕР МЕНЮ ===
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');
    
    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            burgerBtn.classList.toggle('active');
        });

        // Закрывать меню при клике на ссылку (на мобильных)
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                burgerBtn.classList.remove('active');
            });
        });
    }

    // === АНИМАЦИИ ПРИ СКРОЛЛЕ (Intersection Observer) ===
    // Проверяем, не отключены ли анимации пользователем в ОС
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        const fadeUpElements = document.querySelectorAll('.fade-up-element');

        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -10% 0px', // Срабатывает, когда элемент на 10% поднялся над нижним краем экрана
            threshold: 0.1 // Срабатывает, когда хотя бы 10% элемента видно
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Добавляем класс для запуска анимации
                    entry.target.classList.add('is-visible');
                    // Прекращаем наблюдение за элементом после того как он появился
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        fadeUpElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        // Если анимации отключены или Observer не поддерживается - показываем всё сразу
        document.querySelectorAll('.fade-up-element').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
    }
});