const USERNAME = '69hhhh';

document.querySelector('[data-year]').textContent = new Date().getFullYear();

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

document.querySelectorAll('.reveal').forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  observer.observe(element);
});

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
    document.querySelector('[data-repo-count]').textContent = String(repos.length).padStart(2, '0');

    document.querySelectorAll('[data-repo]').forEach((card) => {
      const repo = repos.find((item) => item.name === card.dataset.repo);
      if (!repo) return;
      const updated = card.querySelector('[data-updated]');
      if (updated) updated.textContent = formatUpdated(repo.updated_at);
    });
  })
  .catch(() => {
    // The page keeps its readable fallback values if GitHub rate-limits the request.
  });
