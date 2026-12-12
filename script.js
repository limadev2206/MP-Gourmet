document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('#main-nav');
  const tabButtons = document.querySelectorAll('.tab-btn');
  const menuCards = document.querySelectorAll('#menu-grid .menu-card');
  const emptyNote = document.querySelector('#menu-empty-note');
  const stageButtons = document.querySelectorAll('.stage-btn');
  const stagePanels = document.querySelectorAll('[data-stage-panel]');
  const yearEl = document.querySelector('#current-year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Menu mobile
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Filtro por categoria do cardápio
  function filterMenu(category) {
    let visibleCount = 0;

    menuCards.forEach((card) => {
      const cardCategory = card.dataset.category || '';
      const shouldShow = category === 'todos' || cardCategory === category;
      card.hidden = !shouldShow;

      if (shouldShow) {
        visibleCount += 1;
      }
    });

    if (emptyNote) {
      emptyNote.hidden = visibleCount > 0;
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedCategory = btn.dataset.category || 'todos';
      tabButtons.forEach((item) => {
        item.classList.toggle('is-active', item === btn);
      });
      filterMenu(selectedCategory);
    });
  });

  // Alternância dos planos por série (Berçário, Infantil, Fundamental)
  stageButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetStage = btn.dataset.stage;
      if (!targetStage) return;

      stageButtons.forEach((item) => {
        const isActive = item === btn;
        item.classList.toggle('is-active', isActive);
        item.setAttribute('aria-selected', String(isActive));
      });

      stagePanels.forEach((panel) => {
        panel.hidden = panel.dataset.stagePanel !== targetStage;
      });
    });
  });

  filterMenu('todos');
});

