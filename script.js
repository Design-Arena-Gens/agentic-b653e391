document.addEventListener('DOMContentLoaded', () => {
  const articles = document.querySelectorAll('.story article');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { threshold: 0.25 }
  );

  articles.forEach(article => {
    observer.observe(article);
  });
});
