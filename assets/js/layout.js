// Injects the shared, localized site header and footer.
import { initializeBackToTop } from './backtotop.js';

const pageLinks = [
  { page: 'index', file: 'index.html', key: 'home' },
  { page: 'about', file: 'about.html', key: 'about' },
  { page: 'services', file: 'services.html', key: 'services' },
  { page: 'services-annotation', file: 'services-annotation.html', key: 'services_annotation' },
  { page: 'services-collection', file: 'services-collection.html', key: 'services_collection' },
  { page: 'services-data-engineering', file: 'services-data-engineering.html', key: 'services_data_engineering' },
  { page: 'why_bpo', file: 'why_bpo.html', key: 'why_bpo' },
  { page: 'achievements', file: 'achievements.html', key: 'achievements' },
  { page: 'vision', file: 'vision.html', key: 'vision' },
  { page: 'news', file: 'news.html', key: 'news' },
  { page: 'recruits', file: 'recruits.html', key: 'recruits' },
  { page: 'partners', file: 'partners.html', key: 'partners' },
  { page: 'contact', file: 'contact.html', key: 'contact' }
];

const socialNetworks = ['facebook', 'youtube', 'linkedin', 'instagram', 'zalo'];

function navigationLink(link, currentPage) {
  const currentAttribute = link.page === currentPage ? ' aria-current="page"' : '';
  const activeClass = link.page === currentPage ? ' is-current' : '';
  return `<a class="site-nav__link${activeClass}" href="${link.file}" data-i18n="ui.nav.${link.key}"${currentAttribute}></a>`;
}

function navigationMarkup(currentPage) {
  const servicesOpen = currentPage.startsWith('services');
  const servicesCurrent = currentPage === 'services' ? ' aria-current="page"' : '';
  const servicesActive = servicesOpen ? ' is-current' : '';
  const dropdownExpanded = currentPage === 'services-annotation'
    || currentPage === 'services-collection'
    || currentPage === 'services-data-engineering';
  const servicesChildren = pageLinks
    .filter((link) => link.page.startsWith('services-'))
    .map((link) => {
      return `<li>${navigationLink(link, currentPage).replace('site-nav__link', 'site-nav__link site-nav__sublink')}</li>`;
    })
    .join('');

  return `
    <ul class="site-nav__list">
      <li>${navigationLink(pageLinks[0], currentPage)}</li>
      <li>${navigationLink(pageLinks[1], currentPage)}</li>
      <li class="site-nav__item site-nav__item--services">
        <div class="site-nav__services-row">
          <a class="site-nav__link${servicesActive}" href="services.html" data-i18n="ui.nav.services"${servicesCurrent}></a>
          <button class="site-nav__toggle" type="button" aria-expanded="${dropdownExpanded}" aria-controls="services-submenu" data-i18n-attr="aria-label:ui.nav.services">
            <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="m3.5 6 4.5 4 4.5-4" /></svg>
          </button>
        </div>
        <ul class="site-nav__submenu" id="services-submenu"${dropdownExpanded ? '' : ' hidden'}>${servicesChildren}</ul>
      </li>
      <li>${navigationLink(pageLinks[6], currentPage)}</li>
      <li>${navigationLink(pageLinks[7], currentPage)}</li>
      <li>${navigationLink(pageLinks[8], currentPage)}</li>
      <li>${navigationLink(pageLinks[9], currentPage)}</li>
      <li>${navigationLink(pageLinks[10], currentPage)}</li>
      <li>${navigationLink(pageLinks[11], currentPage)}</li>
      <li>${navigationLink(pageLinks[12], currentPage)}</li>
    </ul>`;
}

function languageFlagMarkup(language) {
  const flags = {
    vi: '<svg viewBox="0 0 24 16" focusable="false"><rect width="24" height="16" fill="var(--flag-vietnam-red)"/><path d="m12 2.2 1.4 4.1h4.4l-3.6 2.6 1.4 4.2-3.6-2.6-3.6 2.6 1.4-4.2-3.6-2.6h4.4Z" fill="var(--flag-vietnam-yellow)"/></svg>',
    en: '<svg viewBox="0 0 24 16" focusable="false"><rect width="24" height="16" fill="var(--white)"/><path d="M0 0h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24V16H0z" fill="var(--flag-usa-red)"/><rect width="10.5" height="8.62" fill="var(--flag-usa-blue)"/><g fill="var(--white)"><circle cx="1.6" cy="1.2" r=".3"/><circle cx="3.5" cy="1.2" r=".3"/><circle cx="5.4" cy="1.2" r=".3"/><circle cx="7.3" cy="1.2" r=".3"/><circle cx="9.2" cy="1.2" r=".3"/><circle cx="2.5" cy="2.8" r=".3"/><circle cx="4.4" cy="2.8" r=".3"/><circle cx="6.3" cy="2.8" r=".3"/><circle cx="8.2" cy="2.8" r=".3"/><circle cx="1.6" cy="4.4" r=".3"/><circle cx="3.5" cy="4.4" r=".3"/><circle cx="5.4" cy="4.4" r=".3"/><circle cx="7.3" cy="4.4" r=".3"/><circle cx="9.2" cy="4.4" r=".3"/><circle cx="2.5" cy="6" r=".3"/><circle cx="4.4" cy="6" r=".3"/><circle cx="6.3" cy="6" r=".3"/><circle cx="8.2" cy="6" r=".3"/><circle cx="1.6" cy="7.6" r=".3"/><circle cx="3.5" cy="7.6" r=".3"/><circle cx="5.4" cy="7.6" r=".3"/><circle cx="7.3" cy="7.6" r=".3"/><circle cx="9.2" cy="7.6" r=".3"/></g></svg>',
    ja: '<svg viewBox="0 0 24 16" focusable="false"><rect width="24" height="16" fill="var(--white)"/><circle cx="12" cy="8" r="4.5" fill="var(--flag-japan-red)"/></svg>'
  };

  return `<span class="language-switch__flag" aria-hidden="true">${flags[language] ?? ''}</span>`;
}

function languageMarkup(currentLanguage) {
  return `
    <div class="language-switch">
      <button class="language-switch__toggle" type="button" aria-expanded="false" aria-controls="language-options" data-i18n-attr="aria-label:ui.language">
        <svg class="language-switch__globe" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg>
        <span class="language-switch__current"></span>
        ${languageFlagMarkup(currentLanguage)}
        <svg class="language-switch__chevron" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="m3.5 6 4.5 4 4.5-4"/></svg>
      </button>
      <div class="language-switch__options" id="language-options" role="group" data-i18n-attr="aria-label:ui.language" hidden>
        <button class="language-switch__option" type="button" data-language="vi" aria-pressed="false"><span data-i18n="ui.language_options.vi"></span>${languageFlagMarkup('vi')}</button>
        <button class="language-switch__option" type="button" data-language="en" aria-pressed="false"><span data-i18n="ui.language_options.en"></span>${languageFlagMarkup('en')}</button>
        <button class="language-switch__option" type="button" data-language="ja" aria-pressed="false"><span data-i18n="ui.language_options.ja"></span>${languageFlagMarkup('ja')}</button>
      </div>
    </div>`;
}

function headerMarkup(currentPage, currentLanguage) {
  return `
    <header class="site-header">
      <div class="site-header__inner">
        <a class="site-header__brand" href="index.html" data-i18n-attr="aria-label:ui.nav.home">
          <img class="site-header__logo" data-img="company_logo">
          <span class="site-header__brand-mark" data-i18n="ui.brand.dept_short"></span>
          <span class="site-header__brand-copy">
            <span class="site-header__brand-dept" data-i18n="ui.brand.dept_full"></span>
            <span class="site-header__brand-company" data-i18n="ui.brand.company"></span>
          </span>
        </a>
        <nav class="site-nav" id="primary-navigation" data-i18n-attr="aria-label:ui.tabs_label" inert>
          ${navigationMarkup(currentPage)}
        </nav>
        <div class="site-header__actions">
          ${languageMarkup(currentLanguage)}
          <button class="site-menu-button" type="button" aria-expanded="false" aria-controls="primary-navigation" data-i18n-attr="aria-label:ui.menu">
            <svg class="site-menu-button__open-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            <svg class="site-menu-button__close-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
      </div>
    </header>`;
}

export function socialIconMarkup(network) {
  const icons = {
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14 21v-8h3l.5-3H14V8.1c0-.9.3-1.6 1.7-1.6h1.9V3.8c-.3 0-1.4-.1-2.7-.1-2.7 0-4.6 1.6-4.6 4.7V10H7.5v3h2.8v8H14Z" /></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="2" y="5" width="20" height="14" rx="4" /><path class="site-social__youtube-play" d="m10 8.5 6 3.5-6 3.5z" /></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5.2 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.5 9h3.4v11.5H3.5V9Zm5.5 0h3.3v1.6h.1a3.6 3.6 0 0 1 3.3-1.8c3.5 0 4.2 2.3 4.2 5.3v6.4h-3.5v-5.7c0-1.4 0-3.2-2-3.2s-2.2 1.5-2.2 3.1v5.8H9V9Z" /></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.7" cy="6.6" r=".8" class="site-social__solid-dot" /></svg>',
    zalo: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 5.5h16v11H9l-5 3V5.5Zm3.1 3.1 4.4 5.1H7.3v1.7h6.5v-1.5L9.4 8.8h4.2V7.1H7.1v1.5Zm7.5.2h1.7v6.6h-1.7V8.8Zm.8-2.7a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" /></svg>'
  };
  return icons[network];
}

export function initializeContactCtaDetails(i18n) {
  const contact = i18n.siteConfig.contact ?? {};
  const fields = [
    { key: 'email', label: 'ui.footer.email', prefix: 'mailto:' },
    { key: 'phone', label: 'ui.footer.phone', prefix: 'tel:' }
  ];

  document.querySelectorAll('[data-contact-details]').forEach((container) => {
    const details = [];

    fields.forEach((field) => {
      const configuredValue = contact[field.key];
      const value = typeof configuredValue === 'string' ? configuredValue.trim() : '';
      if (!value) {
        return;
      }

      const row = document.createElement('p');
      row.className = 'contact-cta__detail';

      const label = document.createElement('span');
      label.textContent = i18n.t(field.label);

      const link = document.createElement('a');
      link.href = `${field.prefix}${value}`;
      link.textContent = value;

      row.append(label, link);
      details.push(row);
    });

    container.replaceChildren(...details);
    container.hidden = details.length === 0;
  });
}

function createContactButtonIcons() {
  const namespace = 'http://www.w3.org/2000/svg';
  const icons = document.createElement('span');
  icons.className = 'contact-button__icons';
  icons.setAttribute('aria-hidden', 'true');

  const paths = [
    'M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.2 18.85a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z',
    'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M22 6l-10 7L2 6'
  ];

  paths.forEach((pathData) => {
    const icon = document.createElementNS(namespace, 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('focusable', 'false');
    icon.classList.add('contact-button__icon');

    const path = document.createElementNS(namespace, 'path');
    path.setAttribute('d', pathData);
    icon.append(path);
    icons.append(icon);
  });

  return icons;
}

export function initializeContactButtonIcons() {
  document.querySelectorAll('a.button[href="contact.html"]').forEach((button) => {
    if (button.querySelector('.contact-button__icons')) {
      return;
    }

    button.prepend(createContactButtonIcons());
  });
}

function footerMarkup(siteConfig, content) {
  const mainPageLinks = ['index', 'about', 'achievements', 'vision', 'news', 'recruits', 'partners', 'contact'];
  const whyAndServiceLinks = [
    'why_bpo',
    'services',
    'services-annotation',
    'services-collection',
    'services-data-engineering'
  ];
  const footerLinkList = (pages) => pages
    .map((page) => pageLinks.find((link) => link.page === page))
    .filter((link) => link)
    .map((link) => `<li><a href="${link.file}" data-i18n="ui.nav.${link.key}"></a></li>`)
    .join('');
  const quickLinks = `
    <div class="site-footer__link-columns">
      <ul class="site-footer__link-list">${footerLinkList(mainPageLinks)}</ul>
      <ul class="site-footer__link-list">${footerLinkList(whyAndServiceLinks)}</ul>
    </div>`;
  const configuredSocialNetworks = socialNetworks.filter((network) => (
    siteConfig.social?.[network]
  ));
  const socials = configuredSocialNetworks.map((network) => `
    <li data-show-if="social.${network}">
      <a class="site-social__link site-social__link--${network}" data-config="social.${network}" data-i18n-attr="aria-label:ui.social_labels.${network}" target="_blank" rel="noopener noreferrer">
        ${socialIconMarkup(network)}
      </a>
    </li>`).join('');

  const footerContactItems = [];
  const currentLanguage = document.documentElement.lang || siteConfig.defaultLang || 'vi';
  const officeMainAddress = (
    (siteConfig.contact?.address?.[currentLanguage] ?? siteConfig.contact?.address?.vi ?? '').trim()
    || content?.about?.offices?.items?.find((office) => office.type === 'main')?.address?.trim()
    || ''
  );
  const officeBranchAddress = (
    content?.about?.offices?.items?.find((office) => office.type === 'branch')?.address?.trim()
    || ''
  );
  const email = (siteConfig.contact?.email ?? '').trim();
  const phone = (siteConfig.contact?.phone ?? '').trim();

  if (officeMainAddress) {
    footerContactItems.push(`<div class="site-footer__contact-item"><strong data-i18n="ui.footer.office_main"></strong><span>${officeMainAddress}</span></div>`);
  }
  if (officeBranchAddress && officeBranchAddress !== officeMainAddress) {
    footerContactItems.push(`<div class="site-footer__contact-item"><strong data-i18n="ui.footer.office_branch"></strong><span>${officeBranchAddress}</span></div>`);
  }
  if (email) {
    footerContactItems.push(`<div class="site-footer__contact-item"><strong data-i18n="ui.footer.email"></strong><a href="mailto:${email}">${email}</a></div>`);
  }
  if (phone) {
    footerContactItems.push(`<div class="site-footer__contact-item"><strong data-i18n="ui.footer.phone"></strong><a href="tel:${phone}">${phone}</a></div>`);
  }

  return `
    <footer class="site-footer">
      <div class="site-footer__inner container">
        <div class="site-footer__identity">
          <a class="site-footer__brand" href="index.html" data-i18n-attr="aria-label:ui.nav.home">
            <img class="site-footer__logo" data-img="company_logo_on_dark">
          </a>
          <p class="site-footer__company" data-i18n="ui.footer_company"></p>
          <p class="site-footer__division" data-i18n="ui.footer_dept"></p>
          ${configuredSocialNetworks.length ? `<div class="site-footer__social">
            <p class="site-footer__label" data-i18n="ui.follow_us"></p>
            <ul class="site-social">${socials}</ul>
          </div>` : ''}
        </div>
        ${footerContactItems.length ? `<div class="site-footer__contact">
          <h2 class="site-footer__heading" data-i18n="ui.footer.address_title"></h2>
          <div class="site-footer__contact-list">${footerContactItems.join('')}</div>
        </div>` : ''}
        <nav class="site-footer__links" data-i18n-attr="aria-label:ui.quick_links">
          <h2 class="site-footer__heading" data-i18n="ui.quick_links"></h2>
          ${quickLinks}
        </nav>
        <div class="site-footer__end">
          <a class="site-footer__parent-link" data-config="parentCompanySite" target="_blank" rel="noopener noreferrer">
            <img class="site-footer__parent-logo" data-img="brycen_japan_logo" alt="">
            <strong data-i18n="ui.parent_site"></strong>
          </a>
          <p class="site-footer__copyright" data-i18n="ui.copyright"></p>
        </div>
      </div>
    </footer>`;
}

function setMenuOpen(header, open) {
  const button = header.querySelector('.site-menu-button');
  const nav = header.querySelector('.site-nav');
  const siteHeader = header.querySelector('.site-header');
  button.setAttribute('aria-expanded', String(open));
  nav.inert = !open && window.matchMedia('(max-width: 1279px)').matches;
  siteHeader.classList.toggle('is-menu-open', open);
}

function closeDropdown(header, returnFocus = false) {
  const toggle = header.querySelector('.site-nav__toggle');
  const submenu = header.querySelector('.site-nav__submenu');
  if (!toggle || !submenu) {
    return;
  }
  toggle.setAttribute('aria-expanded', 'false');
  submenu.hidden = true;
  if (returnFocus) {
    toggle.focus();
  }
}

function setDropdownOpen(header, open, focusFirst = false) {
  const toggle = header.querySelector('.site-nav__toggle');
  const submenu = header.querySelector('.site-nav__submenu');
  if (!toggle || !submenu) {
    return;
  }
  toggle.setAttribute('aria-expanded', String(open));
  submenu.hidden = !open;
  if (focusFirst && open) {
    submenu.querySelector('a')?.focus();
  }
}

function updateLanguageButtons(header, language, i18n) {
  header.querySelectorAll('[data-language]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });
  const currentLanguage = header.querySelector('.language-switch__current');
  if (currentLanguage) {
    currentLanguage.textContent = i18n.t(`ui.language_options.${language}`);
  }
  const currentFlag = header.querySelector('.language-switch__toggle .language-switch__flag');
  if (currentFlag) {
    currentFlag.outerHTML = languageFlagMarkup(language);
  }
}

function setLanguageMenuOpen(header, open, focusFirst = false) {
  const toggle = header.querySelector('.language-switch__toggle');
  const options = header.querySelector('.language-switch__options');
  if (!toggle || !options) {
    return;
  }

  toggle.setAttribute('aria-expanded', String(open));
  options.hidden = !open;
  if (focusFirst && open) {
    options.querySelector('[data-language]')?.focus();
  }
}

function updateUrlLanguage(language) {
  const url = new URL(window.location.href);
  url.searchParams.set('lang', language);
  window.history.replaceState(window.history.state, '', url);
}

function initializeInteractions(header, i18n) {
  const menuButton = header.querySelector('.site-menu-button');
  const nav = header.querySelector('.site-nav');
  const dropdownToggle = header.querySelector('.site-nav__toggle');
  const languageToggle = header.querySelector('.language-switch__toggle');

  const updateNavigationMode = () => {
    const isMobile = window.matchMedia('(max-width: 1279px)').matches;
    nav.inert = isMobile && menuButton.getAttribute('aria-expanded') !== 'true';
    if (!isMobile) {
      setMenuOpen(header, false);
    }
  };

  updateNavigationMode();
  window.addEventListener('resize', updateNavigationMode);

  menuButton.addEventListener('click', () => {
    setMenuOpen(header, menuButton.getAttribute('aria-expanded') !== 'true');
  });

  dropdownToggle.addEventListener('click', () => {
    setDropdownOpen(header, dropdownToggle.getAttribute('aria-expanded') !== 'true');
  });

  languageToggle.addEventListener('click', () => {
    setLanguageMenuOpen(header, languageToggle.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (dropdownToggle.getAttribute('aria-expanded') === 'true') {
        closeDropdown(header, true);
      }
      if (menuButton.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(header, false);
        menuButton.focus();
      }
      return;
    }

    if (event.target === dropdownToggle && event.key === 'ArrowDown') {
      event.preventDefault();
      setDropdownOpen(header, true, true);
      return;
    }

    if (event.target.closest('.site-nav__submenu') && ['ArrowDown', 'ArrowUp'].includes(event.key)) {
      const links = Array.from(nav.querySelectorAll('.site-nav__submenu a'));
      const currentIndex = links.indexOf(document.activeElement);
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      const nextIndex = (currentIndex + direction + links.length) % links.length;
      event.preventDefault();
      links[nextIndex]?.focus();
    }
  });

  nav.addEventListener('click', (event) => {
    if (
      event.target.closest('a')
      && window.matchMedia('(max-width: 1279px)').matches
    ) {
      setMenuOpen(header, false);
    }
  });

  header.addEventListener('click', async (event) => {
    const languageButton = event.target.closest('[data-language]');
    if (!languageButton) {
      return;
    }
    const language = languageButton.dataset.language;
    updateUrlLanguage(language);
    setLanguageMenuOpen(header, false);
    await window.setSiteLanguage(language);
  });

  document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) {
      closeDropdown(header);
      setLanguageMenuOpen(header, false);
      if (menuButton.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(header, false);
      }
      return;
    }

    if (!event.target.closest('.site-nav__item--services')) {
      closeDropdown(header);
    }
    if (!event.target.closest('.language-switch')) {
      setLanguageMenuOpen(header, false);
    }
    if (
      menuButton.getAttribute('aria-expanded') === 'true'
      && !event.target.closest('.site-nav')
      && !event.target.closest('.site-menu-button')
    ) {
      setMenuOpen(header, false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') {
      return;
    }
    if (languageToggle.getAttribute('aria-expanded') === 'true') {
      setLanguageMenuOpen(header, false);
      languageToggle.focus();
    }
    closeDropdown(header);
    if (menuButton.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(header, false);
      menuButton.focus();
    }
  });

  document.addEventListener('langchange', (event) => {
    updateLanguageButtons(header, event.detail?.language ?? i18n.language, i18n);
  });

  updateLanguageButtons(header, i18n.language, i18n);
}

function ensureBackToTopStyles() {
  if (document.querySelector('link[data-back-to-top-styles="true"]')) {
    return;
  }

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'assets/css/backtotop.css';
  link.dataset.backToTopStyles = 'true';
  document.head.append(link);
}

export async function initializeLayout(i18n) {
  const currentPage = document.body.dataset.page ?? 'index';
  const headerTarget = document.querySelector('#site-header');
  const footerTarget = document.querySelector('#site-footer');

  if (!headerTarget || !footerTarget) {
    throw new Error('The page must include #site-header and #site-footer containers.');
  }

  ensureBackToTopStyles();
  headerTarget.innerHTML = headerMarkup(currentPage, i18n.language);
  footerTarget.innerHTML = footerMarkup(i18n.siteConfig, i18n.content);
  initializeContactCtaDetails(i18n);
  initializeInteractions(headerTarget, i18n);
  initializeBackToTop(i18n);
}
