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

document.querySelectorAll('.tile-play').forEach(button => {
    const video = button.previousElementSibling;
    video.controls = false;
    button.hidden = false;

    button.addEventListener('click', () => {
        video.controls = true;
        button.hidden = true;
        video.focus();
        video.play().catch(() => {
            // Leave the native controls available if playback needs another attempt.
        });
    });
});

document.querySelectorAll('.project-collage .project-tile').forEach(tile => {
    const media = tile.querySelector('.collage-media');
    const title = tile.querySelector('h2').textContent.trim();
    const trigger = tile.querySelector('.rock-trigger');
    const copy = tile.querySelector('.tile-copy');
    const details = copy.querySelector('details');
    const dialog = document.createElement('dialog');
    dialog.className = 'project-dialog';
    dialog.id = `${tile.id}-dialog`;
    dialog.setAttribute('aria-labelledby', `${tile.id}-dialog-title`);
    const header = document.createElement('div');
    header.className = 'dialog-heading';
    const heading = document.createElement('h2');
    heading.id = `${tile.id}-dialog-title`;
    heading.textContent = title;
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'dialog-close';
    close.textContent = 'Close';
    header.append(heading, close);
    dialog.append(header, media);
    const description = copy.querySelector(':scope > p');
    if (description) dialog.append(description.cloneNode(true));
    if (details) {
        details.removeAttribute('name');
        details.open = true;
        dialog.append(details);
        const detailsButton = document.createElement('button');
        detailsButton.type = 'button';
        detailsButton.className = 'details-trigger';
        detailsButton.textContent = 'Project details';
        copy.append(detailsButton);
        detailsButton.addEventListener('click', () => dialog.showModal());
    }
    const externalLink = copy.querySelector(':scope > .figure-link');
    if (externalLink) dialog.append(externalLink.cloneNode(true));
    document.body.append(dialog);

    trigger.setAttribute('aria-controls', dialog.id);
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-label', `Open ${title}`);
    trigger.querySelector('.rock-action').textContent = 'Open project';
    trigger.hidden = false;
    tile.classList.add('rock-ready');
    trigger.addEventListener('click', () => dialog.showModal());
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => media.querySelector('video')?.pause());
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
});
