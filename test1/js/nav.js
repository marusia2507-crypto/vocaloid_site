document.addEventListener('DOMContentLoaded', function () {
    // Берём текущее имя файла из адреса
    let currentPage = location.pathname.split('/').pop();

    // Если пусто (открыт корень сайта) — считаем, что это index.html
    if (!currentPage || currentPage === '') {
        currentPage = 'index.html';
    }

    // Убираем возможные параметры (?...) и якоря (#...)
    currentPage = currentPage.split('?')[0].split('#')[0];

    console.log('Текущая страница:', currentPage); // для отладки

    const links = document.querySelectorAll('.nav-link');

    links.forEach(function (link) {
        const href = link.getAttribute('href');
        if (!href) return;

        // Убираем якорь из ссылки: task.html#top -> task.html
        const hrefPage = href.split('#')[0];

        console.log('Проверяем ссылку:', hrefPage); // для отладки

        if (hrefPage === currentPage) {
            link.classList.add('active');
            link.style.fontWeight = 'bold';
            link.style.color = '#004d40';
            link.style.textDecoration = 'underline';

            const img = link.querySelector('img');
            if (img) {
                img.style.border = '2px solid #004d40';
                img.style.borderRadius = '50%';
                img.style.padding = '2px';
            }
        }
    });
});