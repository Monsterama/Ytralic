document.querySelectorAll('.video-card').forEach(card => {
  card.addEventListener('click', () => {
    const file = card.dataset.file;
    const title = card.dataset.title;

    // Schon ein Video drin? Dann nichts machen
    if (card.querySelector('video')) return;

    // Thumbnail entfernen
    const thumb = card.querySelector('.thumbnail-container');
    if (thumb) thumb.remove();

    // Video einfügen
    const video = document.createElement('video');
    video.src = 'videos/' + file;
    video.controls = true;
    video.autoplay = true;
    video.style.width = '100%';
    video.style.height = '100%';
    video.style.objectFit = 'cover';
    card.prepend(video);
  });
});
