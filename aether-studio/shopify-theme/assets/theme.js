document.addEventListener('DOMContentLoaded', () => {
  const select = document.getElementById('ProductSelect');
  if (select) {
    select.addEventListener('change', () => {
      const url = new URL(window.location.href);
      url.searchParams.set('variant', select.value);
      window.history.replaceState({}, '', url);
    });
  }
});
