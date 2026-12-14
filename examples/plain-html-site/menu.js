// Behaviour only: highlights a menu item on hover. It never writes content into the page.
document.querySelectorAll('.menu-item').forEach(function (item) {
  item.addEventListener('mouseenter', function () { item.classList.add('is-highlighted'); });
  item.addEventListener('mouseleave', function () { item.classList.remove('is-highlighted'); });
});
