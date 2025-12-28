$(document).ready(function() {
    // 3. Создание анимированного меню
    createAnimatedMenu();
    
    // 4. Выделение разделов при выборе пункта меню
    setupMenuClickHandlers();
    
    // 5. Выделение столбцов таблицы
    setupTableColumnHighlight();
    
    // 6. Подключение плагина для aside элементов
    $('.aside-element').asideEnhancer();
    
    // 7. Анимация логотипа при наведении
    setupLogoAnimation();
    
    // Валидация формы
    setupFormValidation();
});

// 3. Функция создания анимированного меню
function createAnimatedMenu() {
    const menuContainer = $('#jquery-menu');
    const menu = $('<ul></ul>');
    
    // Создаем пункты меню для статей
    $('article.content-article').each(function(index, article) {
        const articleId = $(article).attr('id');
        const articleTitle = $(article).find('.card-title').text().trim();
        
        const menuItem = $('<li></li>');
        const menuLink = $('<a href="#"></a>')
            .text(articleTitle)
            .attr('data-target', articleId);
        
        const subMenu = $('<ul></ul>');
        
        // Создаем подпункты меню для секций
        $(article).find('section.content-section').each(function(sectionIndex, section) {
            const sectionId = $(section).attr('id');
            const sectionTitle = $(section).find('h3, h4').first().text().trim();
            
            const subMenuItem = $('<li></li>');
            const subMenuLink = $('<a href="#"></a>')
                .text(sectionTitle)
                .attr('data-target', sectionId);
            
            subMenuItem.append(subMenuLink);
            subMenu.append(subMenuItem);
        });
        
        menuItem.append(menuLink);
        if (subMenu.children().length > 0) {
            menuItem.append(subMenu);
        }
        menu.append(menuItem);
    });
    
    menuContainer.append(menu);
}

// 4. Обработчики кликов по меню
function setupMenuClickHandlers() {
    $('#jquery-menu').on('click', 'a[data-target]', function(e) {
        e.preventDefault();
        
        const targetId = $(this).data('target');
        const $targetElement = $('#' + targetId);
        
        if ($targetElement.length) {
            // Убираем выделение со всех элементов
            $('.highlighted').removeClass('highlighted');
            
            // Добавляем выделение к целевому элементу
            $targetElement.addClass('highlighted');
            
            // Плавная прокрутка к элементу
            $('html, body').animate({
                scrollTop: $targetElement.offset().top - 100
            }, 500);
        }
    });
}

// 5. Выделение столбцов таблицы
function setupTableColumnHighlight() {
    let currentHighlightedColumn = null;
    
    $('#actors-table th.sortable-column').click(function() {
        const columnIndex = $(this).index();
        const table = $(this).closest('table');
        
        // Если уже выделен этот столбец - убираем выделение
        if (currentHighlightedColumn === columnIndex) {
            table.find('td, th').removeClass('column-highlighted');
            currentHighlightedColumn = null;
            return;
        }
        
        // Убираем предыдущее выделение
        table.find('td, th').removeClass('column-highlighted');
        
        // Выделяем весь столбец
        table.find('tr').each(function() {
            const cell = $(this).find('td, th').eq(columnIndex);
            cell.addClass('column-highlighted');
        });
        
        currentHighlightedColumn = columnIndex;
    });
}

// 7. Анимация логотипа
function setupLogoAnimation() {
    const $logo = $('#logo');
    
    $logo.hover(
        function() {
            // При наведении - "мигание" прозрачностью
            $(this).css('opacity', '0.5');
            
            // Создаем эффект мигания
            let blinkCount = 0;
            const blinkInterval = setInterval(() => {
                blinkCount++;
                const opacity = blinkCount % 2 === 0 ? 0.5 : 0.3;
                $(this).css('opacity', opacity);
                
                if (blinkCount >= 6) { // 3 полных цикла
                    clearInterval(blinkInterval);
                    $(this).css('opacity', '0.5');
                }
            }, 200);
            
            // Сохраняем ID интервала для очистки
            $(this).data('blinkInterval', blinkInterval);
        },
        function() {
            // При уходе мыши - возвращаем исходную прозрачность
            const blinkInterval = $(this).data('blinkInterval');
            if (blinkInterval) {
                clearInterval(blinkInterval);
            }
            $(this).css('opacity', '1');
        }
    );
}

// Валидация формы
function setupFormValidation() {
    $('#surveyForm').submit(function(e) {
        e.preventDefault();
        
        if (this.checkValidity() === false) {
            e.stopPropagation();
        } else {
            // Здесь можно добавить отправку формы
            alert('Форма успешно отправлена!');
        }
        
        $(this).addClass('was-validated');
    });
}