// Starts localization, shared layout, page rendering, and page behaviors.
import { initI18n } from './i18n.js';
import {
  initializeContactButtonIcons,
  initializeContactCtaDetails,
  initializeLayout
} from './layout.js';
import { renderPage } from './render.js';
import { initReveal } from './reveal.js';
import { initHomeCounters } from './home.js';
import { renderHomeServices, renderServices } from './services.js';
import { renderWhyBpoPages } from './why_bpo-pages.js';
import { renderSocial } from './social.js';
import { initializeNews, renderNews } from './news.js';
import { initializeMarquee } from './marquee.js';
import { initializeRecruitment, renderRecruitment } from './recruits.js';
import { initializeContact } from './contact.js';

// Refresh open public content pages after a local admin save.
if ('BroadcastChannel' in window) {
  const adminUpdates = new BroadcastChannel('brycen-content-updated');
  adminUpdates.addEventListener('message', (event) => {
    const page = document.body?.dataset.page;
    const changedFile = event.data?.file;
    const affectsPage = (page === 'news' && changedFile === 'news.json')
      || (page === 'recruits' && changedFile === 'recruits.json')
      || (page === 'home' && changedFile === 'news.json');
    if (affectsPage) window.location.reload();
  });
}

const openPageMessage = 'Hãy mở trang bằng Live Server (không bấm đúp file .html)';

function showStartupError(error) {
  console.error('The site could not load its content.', error);
  if (window.location.protocol !== 'file:') {
    return;
  }

  const main = document.querySelector('#main') ?? document.body;
  main.replaceChildren(document.createTextNode(openPageMessage));
}

async function start() {
  try {
    const i18n = await initI18n();

    await initializeLayout(i18n);

    window.siteI18n = i18n;
    window.setSiteLanguage = async (language) => {
      try {
        await i18n.setLanguage(language);
        document.dispatchEvent(new CustomEvent('langchange', {
          detail: { language: i18n.language }
        }));
      } catch (error) {
        showStartupError(error);
      }
    };

    document.addEventListener('langchange', () => {
      renderPage(i18n);
      renderNews(i18n);
      renderRecruitment(i18n);
      renderSocial(i18n);
      renderHomeServices(i18n);
      renderServices(i18n);
      renderWhyBpoPages(i18n);
      initializeContact(i18n);
      initializeContactCtaDetails(i18n);
      initializeContactButtonIcons();
      initializeMarquee();
      initReveal();
      initHomeCounters();
    });
    renderPage(i18n);
    await initializeNews(i18n);
    await initializeRecruitment(i18n);
    renderSocial(i18n);
    renderHomeServices(i18n);
    renderServices(i18n);
    renderWhyBpoPages(i18n);
    initializeContact(i18n);
    initializeContactCtaDetails(i18n);
    initializeContactButtonIcons();
    initializeMarquee();
    initReveal();
    initHomeCounters();
  } catch (error) {
    showStartupError(error);
  }
}

start();
