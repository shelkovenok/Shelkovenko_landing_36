/*
 * Симульована воронка продажів для Google Analytics 4.
 * Етапи: page_view (автоматично) → view_item (перегляд ціни послуги)
 *        → begin_checkout (натискання «Замовити») → generate_lead (надсилання заявки).
 * Форма нікуди не надсилає дані: це навчальний сайт.
 */
(function () {
    function track(eventName, params) {
        if (typeof gtag === 'function') {
            gtag('event', eventName, params || {});
        }
    }

    var serviceSelect = document.getElementById('service');

    // Етап 2: користувач відкрив картку послуги з ціною
    document.querySelectorAll('.js-view').forEach(function (link) {
        link.addEventListener('click', function () {
            track('view_item', { item_category: 'zatochuvannya', item_name: link.dataset.item });
        });
    });

    // Етап 3: користувач натиснув «Замовити»
    document.querySelectorAll('.js-order').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            var item = btn.dataset.item;
            track('begin_checkout', { item_name: item });
            if (serviceSelect && item && item !== 'hero') {
                serviceSelect.value = item;
            }
            // Кнопки у вікнах із цінами: спершу закриваємо вікно, потім гортаємо до форми
            if (btn.closest('.modal')) {
                e.preventDefault();
                var modalEl = btn.closest('.modal');
                modalEl.addEventListener('hidden.bs.modal', function onHidden() {
                    modalEl.removeEventListener('hidden.bs.modal', onHidden);
                    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                });
            }
        });
    });

    // Етап 4: надсилання заявки
    var form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var ok = form.elements['name'].value.trim() !== '' && form.elements['phone'].value.trim() !== '';
            document.getElementById('submitErrorMessage').classList.toggle('d-none', ok);
            if (!ok) { return; }
            track('generate_lead', { item_name: serviceSelect ? serviceSelect.value : '', currency: 'UAH', value: 150 });
            document.getElementById('submitSuccessMessage').classList.remove('d-none');
            form.reset();
        });
    }
})();
