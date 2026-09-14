const USERNAME = '69hhhh';

const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();

const revealElements = document.querySelectorAll('.reveal');

document.querySelectorAll('img').forEach((image) => {
  image.addEventListener('error', () => {
    image.hidden = true;
  });
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
    observer.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add('visible'));
}

const formatUpdated = (value) => {
  const date = new Date(value);
  return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(date);
};

fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`)
  .then((response) => {
    if (!response.ok) throw new Error('GitHub data unavailable');
    return response.json();
  })
  .then((repos) => {
    document.querySelectorAll('[data-repo]').forEach((card) => {
      const repo = repos.find((item) => item.name === card.dataset.repo);
      const updated = card.querySelector('[data-updated]');
      if (repo && updated) updated.textContent = formatUpdated(repo.updated_at);
    });
  })
  .catch(() => {
    // The page keeps readable fallback values if GitHub rate-limits the request.
  });
