document.querySelectorAll('[data-image-widget]').forEach(widget => {
    const toolbar = widget.querySelector('.widget-toolbar');
    const buttons = toolbar.querySelectorAll('[data-image-choice]');
    const images = widget.querySelectorAll('[data-image-view]');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            buttons.forEach(choice => {
                choice.setAttribute('aria-pressed', String(choice === button));
            });
            images.forEach(image => {
                image.hidden = image.dataset.imageView !== button.dataset.imageChoice;
            });
        });
    });

    toolbar.hidden = false;
});
