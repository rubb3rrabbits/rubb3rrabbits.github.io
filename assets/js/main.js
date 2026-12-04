(function () {
  'use strict';

  // Light / Dark theme toggle
  var toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') || 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {}
    });
  }

  // Client-side filtering and search for Projects and Journal pages
  var filterBars = document.querySelectorAll('[data-filter-scope]');
  filterBars.forEach(function (bar) {
    var scope = bar.getAttribute('data-filter-scope');
    var list = document.querySelector('[data-filter-list="' + scope + '"]');
    var emptyBanner = document.querySelector('[data-filter-empty="' + scope + '"]');
    if (!list) return;

    var pills = bar.querySelectorAll('.filter-pill');
    var searchInput = bar.querySelector('[data-search-input]');
    var items = list.querySelectorAll('[data-search]');
    var attrName = scope === 'projects' ? 'data-status' : 'data-project';
    var activeFilter = 'all';

    function applyFilters() {
      var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      var visibleCount = 0;

      items.forEach(function (item) {
        var itemValue = (item.getAttribute(attrName) || '').toLowerCase();
        var searchBlob = (item.getAttribute('data-search') || '').toLowerCase();
        var matchesFilter = activeFilter === 'all' || itemValue === activeFilter;
        var matchesQuery = !query || searchBlob.indexOf(query) !== -1;
        var show = matchesFilter && matchesQuery;

        item.classList.toggle('is-hidden', !show);
        if (show) visibleCount += 1;
      });

      if (emptyBanner) {
        emptyBanner.classList.toggle('is-hidden', visibleCount > 0);
      }
    }

    function setActiveFilter(value) {
      var matched = false;
      pills.forEach(function (pill) {
        var pillVal = pill.getAttribute('data-filter-value');
        var isTarget = pillVal === value;
        if (isTarget) matched = true;
        pill.classList.toggle('is-active', isTarget);
      });
      activeFilter = matched ? value : 'all';
      if (!matched && pills.length > 0) {
        pills[0].classList.add('is-active');
      }
      applyFilters();
    }

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        var value = pill.getAttribute('data-filter-value') || 'all';
        setActiveFilter(value);
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', applyFilters);
    }

    // Honor URL hash on /projects/ (e.g. /projects/#building)
    if (scope === 'projects' && window.location.hash) {
      var hashStatus = window.location.hash.slice(1).toLowerCase();
      setActiveFilter(hashStatus);
    }
  });
})();

