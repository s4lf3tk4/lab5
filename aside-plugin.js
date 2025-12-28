(function($) {
    $.fn.asideEnhancer = function(options) {
        const settings = $.extend({
            expandedClass: 'expanded',
            animationDuration: 500,
            fontSizeMultiplier: 1.5
        }, options);
        
        return this.each(function() {
            const $aside = $(this);
            let isExpanded = false;
            let originalStyles = {};
            
            // Сохраняем оригинальные стили и позицию
            function saveOriginalStyles() {
                originalStyles = {
                    position: $aside.css('position'),
                    top: $aside.css('top'),
                    left: $aside.css('left'),
                    width: $aside.css('width'),
                    height: $aside.css('height'),
                    fontSize: $aside.find('.card-body').css('font-size'),
                    zIndex: $aside.css('z-index'),
                    backgroundColor: $aside.css('background-color'),
                    color: $aside.css('color')
                };
            }
            
            // Восстанавливаем оригинальные стили
            function restoreOriginalStyles() {
                $aside.css({
                    position: originalStyles.position,
                    top: originalStyles.top,
                    left: originalStyles.left,
                    width: originalStyles.width,
                    height: originalStyles.height,
                    'z-index': originalStyles.zIndex,
                    'background-color': originalStyles.backgroundColor,
                    'color': originalStyles.color
                });
                
                $aside.find('.card-body').animate({
                    'font-size': originalStyles.fontSize
                }, settings.animationDuration);
            }
            
            // Раскрываем aside элемент
            function expandAside() {
                saveOriginalStyles();
                
                $aside.addClass(settings.expandedClass);
                
                // Анимация увеличения шрифта
                $aside.find('.card-body').animate({
                    'font-size': `calc(${originalStyles.fontSize} * ${settings.fontSizeMultiplier})`
                }, settings.animationDuration);
                
                isExpanded = true;
                
                // Добавляем затемнение фона
                $('body').append('<div class="aside-overlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); z-index: 9999;"></div>');
                
                // Закрытие по клику на overlay
                $('.aside-overlay').click(function() {
                    collapseAside();
                });
            }
            
            // Сворачиваем aside элемент
            function collapseAside() {
                $aside.removeClass(settings.expandedClass);
                restoreOriginalStyles();
                isExpanded = false;
                
                // Удаляем overlay
                $('.aside-overlay').remove();
            }
            
            // Обработчик клика
            $aside.click(function(e) {
                e.stopPropagation();
                
                if (!isExpanded) {
                    expandAside();
                } else {
                    collapseAside();
                }
            });
            
            // Инициализация
            saveOriginalStyles();
        });
    };
})(jQuery);