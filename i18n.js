/**
 * i18n.js — L. Efraim Ltd.
 * Bilingual Hebrew / English translation layer.
 *
 * Usage:
 *   - Add data-i18n="key" to any element whose textContent should switch.
 *   - Call window.efraim.setLocale('he') / ('en') from the language toggle.
 *   - Locale persists across pages via localStorage ('efraim_locale').
 *   - Switching updates html[lang], html[dir], all [data-i18n] elements,
 *     and the toggle button active states — in one call.
 *
 * [CLIENT TO CONFIRM] placeholders in Hebrew copy are intentional:
 * they will be replaced with approved translations once supplied by client.
 */

(function () {
  'use strict';

  /* ----------------------------------------------------------------
     TRANSLATION DICTIONARY
  ---------------------------------------------------------------- */
  var T = {

    en: {
      /* Navigation */
      'nav.projects':      'Projects',
      'nav.capabilities':  'Capabilities',
      'nav.platforms':     'Platforms',
      'nav.parametric':    'Parametric',
      'nav.insights':      'Insights',
      'nav.standards':     'Standards',
      'nav.about':         'About',
      'nav.contact':       'Contact',
      'nav.all-commissions': 'All Commissions',

      /* Buttons & CTAs */
      'btn.start-project':        'Start a project \u2192',
      'btn.start-project-arrow':  'Start a Project \u2192',
      'btn.all-projects':         'All Projects \u2192',
      'btn.case-study':           'Case Study \u2192',
      'btn.see-capabilities':     'See All Capabilities \u2192',
      'btn.send-enquiry':         'Send Enquiry \u2192',
      'btn.download-brochure':    'Download Brochure \u2192',
      'btn.view-project':         'View Project \u2192',
      'btn.enter-site':           'Enter the site \u2192',

      /* Common section labels */
      'label.specialist-facade':  'Specialist Fa\u00e7ade Engineering \u00b7 Since 1994',
      'label.featured-projects':  'Featured Projects',
      'label.who-we-are':         'Who We Are',
      'label.engineering-innovation': 'Engineering Innovation',
      'label.capabilities':       'Our Capabilities',
      'label.platforms':          'Our Platforms',
      'label.clients':            'Selected Clients',
      'label.about':              'About',
      'label.parametric':         'Parametric Design',
      'label.contact':            'Contact',
      'label.all-projects':       'All Projects',

      /* Home page headings */
      'home.h1.part1':            'Fa\u00e7ade engineering for',
      'home.h1.part2':            'complex building envelopes.',
      'home.authority':           'Israel\u2019s leading',
      'home.authority.highlight': 'fa\u00e7ade engineering',
      'home.authority.end':       'office.',
      'home.about.heading':       'Israel\u2019s leading fa\u00e7ade engineering office.',
      'home.cta.heading':         'Ready to start your project?',
      'home.cta.body':            'Every complex facade begins with a conversation. Describe your project and we\u2019ll respond within one business day.',
      'home.newsletter.label':    'Stay informed',
      'home.newsletter.btn':      'Subscribe \u2192',
      'home.newsletter.placeholder': 'Your email address',

      /* Projects page */
      'projects.h1':             'Projects',
      'projects.label':          'Portfolio',
      'projects.subtitle':       'Selected commissions across Israel and abroad.',
      'projects.filter.all':     'All Projects',
      'projects.filter.curtain-wall': 'Curtain Wall',
      'projects.filter.cladding': 'Cladding',
      'projects.filter.structural-glazing': 'Structural Glazing',
      'projects.filter.residential': 'Residential',
      'projects.filter.commercial': 'Commercial',

      /* Capabilities page */
      'capabilities.h1':         'Capabilities',
      'capabilities.label':      'What We Do',

      /* Platforms page */
      'platforms.h1':            'Platforms',
      'platforms.label':         'Our Tools',

      /* Parametric page */
      'parametric.h1':           'Parametric Design',
      'parametric.label':        'Engineering Innovation',

      /* About page */
      'about.h1':                'About L. Efraim',
      'about.label':             'Who We Are',

      /* Contact page */
      'contact.h1':              'Start a Project',
      'contact.label':           'Get in Touch',
      'contact.form.name':       'Full Name',
      'contact.form.company':    'Company / Organisation',
      'contact.form.email':      'Email Address',
      'contact.form.phone':      'Phone Number',
      'contact.form.city':       'City / Location',
      'contact.form.message':    'Tell us about your project',
      'contact.form.submit':     'Send Enquiry \u2192',

      /* Case study */
      'cs.section.challenge':    'The Challenge',
      'cs.section.approach':     'Engineering Approach',
      'cs.section.parametric':   'Parametric & Engineering',
      'cs.section.outcome':      'Outcome',
      'cs.section.gallery':      'Project Gallery',
      'cs.nav.all-projects':     'Back to all projects',
      'cs.nav.next-project':     'Next Project',
      'cs.nav.view-case-study':  'View Case Study',
      'cs.cta.label':            'Ready to start?',
      'cs.cta.heading':          'Start a project with us.',
      'cs.cta.body':             'Every complex fa\u00e7ade begins with a conversation. Tell us about your project and we will tell you how we can help.',
      'cs.fact.system':          'System',
      'cs.fact.materials':       'Materials',
      'cs.fact.role':            'Role',
      'cs.media.technical':      '[Technical drawings \u2014 client to supply]',
      'cs.media.parametric':     '[Parametric workflow video \u2014 client to supply]',

      /* Footer */
      'footer.copyright':   '\u00a9 2025 L. Efraim Ltd. All rights reserved.',
      'footer.address':     '19 Sakharov St., Rishon LeZion',
      'footer.est':         'Est. 1994 \u00b7 Rishon LeZion, Israel',

      /* Misc */
      'misc.est':           'Est. 1994 / Rishon LeZion, IL',
      'misc.scroll':        'Scroll to explore'
    },

    he: {
      /* Navigation */
      'nav.projects':      '\u05e4\u05e8\u05d5\u05d9\u05e7\u05d8\u05d9\u05dd',
      'nav.capabilities':  '\u05d9\u05db\u05d5\u05dc\u05d5\u05ea',
      'nav.platforms':     '\u05e4\u05dc\u05d8\u05e4\u05d5\u05e8\u05de\u05d5\u05ea',
      'nav.parametric':    '\u05e4\u05e8\u05de\u05d8\u05e8\u05d9',
      'nav.insights':      '\u05ea\u05d5\u05db\u05df \u05de\u05e7\u05e6\u05d5\u05e2\u05d9',
      'nav.standards':     '\u05e1\u05d8\u05e0\u05d3\u05e8\u05d8\u05d9\u05dd',
      'nav.about':         '\u05d0\u05d5\u05d3\u05d5\u05ea',
      'nav.contact':       '\u05e6\u05d5\u05e8 \u05e7\u05e9\u05e8',
      'nav.all-commissions': '\u05db\u05dc \u05d4\u05e4\u05e8\u05d5\u05d9\u05e7\u05d8\u05d9\u05dd',

      /* Buttons & CTAs */
      'btn.start-project':        '\u2190 \u05d4\u05ea\u05d7\u05dc \u05e4\u05e8\u05d5\u05d9\u05e7\u05d8',
      'btn.start-project-arrow':  '\u2190 \u05d4\u05ea\u05d7\u05dc \u05e4\u05e8\u05d5\u05d9\u05e7\u05d8',
      'btn.all-projects':         '\u2190 \u05db\u05dc \u05d4\u05e4\u05e8\u05d5\u05d9\u05e7\u05d8\u05d9\u05dd',
      'btn.case-study':           '\u2190 \u05de\u05e7\u05e8\u05d4 \u05dc\u05de\u05d7\u05e7\u05e8',
      'btn.see-capabilities':     '\u2190 \u05e8\u05d0\u05d4 \u05d9\u05db\u05d5\u05dc\u05d5\u05ea',
      'btn.send-enquiry':         '\u2190 \u05e9\u05dc\u05d7 \u05e4\u05e0\u05d9\u05d9\u05d4',
      'btn.download-brochure':    '\u2190 \u05d4\u05d5\u05e8\u05d3 \u05d7\u05d5\u05d1\u05e8\u05ea',
      'btn.view-project':         '\u2190 \u05e6\u05e4\u05d4 \u05d1\u05e4\u05e8\u05d5\u05d9\u05e7\u05d8',
      'btn.enter-site':           '\u2190 \u05db\u05e0\u05d9\u05e1\u05d4 \u05dc\u05d0\u05ea\u05e8',

      /* Common section labels */
      'label.specialist-facade':  '\u05d4\u05e0\u05d3\u05e1\u05ea \u05d7\u05d6\u05d9\u05ea\u05d5\u05ea \u05de\u05ea\u05de\u05d7\u05d4 \u00b7 \u05de\u05d0\u05d6 1994',
      'label.featured-projects':  '\u05e4\u05e8\u05d5\u05d9\u05e7\u05d8\u05d9\u05dd \u05e0\u05d1\u05d7\u05e8\u05d9\u05dd',
      'label.who-we-are':         '\u05de\u05d9 \u05d0\u05e0\u05d7\u05e0\u05d5',
      'label.engineering-innovation': '\u05d7\u05d3\u05e9\u05e0\u05d5\u05ea \u05d4\u05e0\u05d3\u05e1\u05d9\u05ea',
      'label.capabilities':       '\u05d9\u05db\u05d5\u05dc\u05d5\u05ea\u05d9\u05e0\u05d5',
      'label.platforms':          '\u05d4\u05e4\u05dc\u05d8\u05e4\u05d5\u05e8\u05de\u05d5\u05ea \u05e9\u05dc\u05e0\u05d5',
      'label.clients':            '\u05dc\u05e7\u05d5\u05d7\u05d5\u05ea \u05e0\u05d1\u05d7\u05e8\u05d9\u05dd',
      'label.about':              '\u05d0\u05d5\u05d3\u05d5\u05ea',
      'label.parametric':         '\u05e2\u05d9\u05e6\u05d5\u05d1 \u05e4\u05e8\u05de\u05d8\u05e8\u05d9',
      'label.contact':            '\u05e6\u05d5\u05e8 \u05e7\u05e9\u05e8',
      'label.all-projects':       '\u05db\u05dc \u05d4\u05e4\u05e8\u05d5\u05d9\u05e7\u05d8\u05d9\u05dd',

      /* Home page headings */
      'home.h1.part1':            '\u05d4\u05e0\u05d3\u05e1\u05ea \u05d7\u05d6\u05d9\u05ea\u05d5\u05ea \u05dc',
      'home.h1.part2':            '\u05de\u05e2\u05d8\u05e4\u05d5\u05ea \u05d1\u05e0\u05d9\u05d9\u05d4 \u05de\u05d5\u05e8\u05db\u05d1\u05d5\u05ea.',
      'home.authority':           '\u05d4\u05de\u05e9\u05e8\u05d3 \u05d4\u05de\u05d5\u05d1\u05d9\u05dc \u05d1\u05d9\u05e9\u05e8\u05d0\u05dc \u05dc\u05d4\u05e0\u05d3\u05e1\u05ea',
      'home.authority.highlight': '\u05d7\u05d6\u05d9\u05ea\u05d5\u05ea',
      'home.authority.end':       '\u05d1\u05e0\u05d9\u05d9\u05df.',
      'home.about.heading':       '\u05d4\u05de\u05e9\u05e8\u05d3 \u05d4\u05de\u05d5\u05d1\u05d9\u05dc \u05d1\u05d9\u05e9\u05e8\u05d0\u05dc \u05dc\u05d4\u05e0\u05d3\u05e1\u05ea \u05d7\u05d6\u05d9\u05ea\u05d5\u05ea.',
      'home.cta.heading':         '\u05de\u05d5\u05db\u05e0\u05d9\u05dd \u05dc\u05d4\u05ea\u05d7\u05d9\u05dc?',
      'home.cta.body':            '\u05db\u05dc \u05d7\u05d6\u05d9\u05ea \u05de\u05d5\u05e8\u05db\u05d1\u05ea \u05de\u05ea\u05d7\u05d9\u05dc\u05d4 \u05d1\u05e9\u05d9\u05d7\u05d4. \u05e1\u05e4\u05e8\u05d5 \u05dc\u05e0\u05d5 \u05e2\u05dc \u05d4\u05e4\u05e8\u05d5\u05d9\u05e7\u05d8 \u05d5\u05e0\u05d7\u05d6\u05d5\u05e8 \u05d1\u05d9\u05d5\u05dd \u05e2\u05e1\u05e7\u05d9\u05dd \u05d0\u05d7\u05d3.',
      'home.newsletter.label':    '\u05d4\u05d9\u05e9\u05d0\u05e8\u05d5 \u05de\u05e2\u05d5\u05d3\u05db\u05e0\u05d9\u05dd',
      'home.newsletter.btn':      '\u2190 \u05d4\u05d9\u05e8\u05e9\u05de\u05d5',
      'home.newsletter.placeholder': '\u05db\u05ea\u05d5\u05d1\u05ea \u05d4\u05d3\u05d5\u05d0\u05dc \u05e9\u05dc\u05da',

      /* Projects page */
      'projects.h1':             '\u05e4\u05e8\u05d5\u05d9\u05e7\u05d8\u05d9\u05dd',
      'projects.label':          '\u05ea\u05d9\u05e7 \u05d0\u05d5\u05e1\u05e3',
      'projects.subtitle':       '\u05e2\u05d1\u05d5\u05d3\u05d5\u05ea \u05e0\u05d1\u05d7\u05e8\u05d5\u05ea \u05d1\u05d9\u05e9\u05e8\u05d0\u05dc \u05d5\u05d1\u05d7\u05d5\u05dc.',
      'projects.filter.all':     '\u05db\u05dc \u05d4\u05e4\u05e8\u05d5\u05d9\u05e7\u05d8\u05d9\u05dd',
      'projects.filter.curtain-wall': '\u05e7\u05d9\u05e8 \u05e2\u05d9\u05d5\u05d5\u05e8',
      'projects.filter.cladding': '\u05e2\u05d8\u05d9\u05e4\u05d4',
      'projects.filter.structural-glazing': '\u05d6\u05d9\u05d2\u05d5\u05d2 \u05e7\u05d5\u05e0\u05e1\u05d8\u05e8\u05d5\u05e7\u05d8\u05d9\u05d1\u05d9',
      'projects.filter.residential': '\u05de\u05d2\u05d5\u05e8\u05d9\u05dd',
      'projects.filter.commercial': '\u05de\u05e1\u05d7\u05e8\u05d9',

      /* Capabilities page */
      'capabilities.h1':         '\u05d9\u05db\u05d5\u05dc\u05d5\u05ea',
      'capabilities.label':      '\u05de\u05d4 \u05d0\u05e0\u05d7\u05e0\u05d5 \u05e2\u05d5\u05e9\u05d9\u05dd',

      /* Platforms page */
      'platforms.h1':            '\u05e4\u05dc\u05d8\u05e4\u05d5\u05e8\u05de\u05d5\u05ea',
      'platforms.label':         '\u05d4\u05db\u05dc\u05d9\u05dd \u05e9\u05dc\u05e0\u05d5',

      /* Parametric page */
      'parametric.h1':           '\u05e2\u05d9\u05e6\u05d5\u05d1 \u05e4\u05e8\u05de\u05d8\u05e8\u05d9',
      'parametric.label':        '\u05d7\u05d3\u05e9\u05e0\u05d5\u05ea \u05d4\u05e0\u05d3\u05e1\u05d9\u05ea',

      /* About page */
      'about.h1':                '\u05d0\u05d5\u05d3\u05d5\u05ea \u05dc. \u05d0\u05e4\u05e8\u05d9\u05d9\u05dd',
      'about.label':             '\u05de\u05d9 \u05d0\u05e0\u05d7\u05e0\u05d5',

      /* Contact page */
      'contact.h1':              '\u05d4\u05ea\u05d7\u05d9\u05dc\u05d5 \u05e4\u05e8\u05d5\u05d9\u05e7\u05d8',
      'contact.label':           '\u05e6\u05d5\u05e8 \u05e7\u05e9\u05e8',
      'contact.form.name':       '\u05e9\u05dd \u05de\u05dc\u05d0',
      'contact.form.company':    '\u05d7\u05d1\u05e8\u05d4 / \u05d0\u05e8\u05d2\u05d5\u05df',
      'contact.form.email':      '\u05db\u05ea\u05d5\u05d1\u05ea \u05d3\u05d5\u05d0\u05dc',
      'contact.form.phone':      '\u05de\u05e1\u05e4\u05e8 \u05d8\u05dc\u05e4\u05d5\u05df',
      'contact.form.city':       '\u05e2\u05d9\u05e8 / \u05de\u05d9\u05e7\u05d5\u05dd',
      'contact.form.message':    '\u05e1\u05e4\u05e8\u05d5 \u05dc\u05e0\u05d5 \u05e2\u05dc \u05d4\u05e4\u05e8\u05d5\u05d9\u05e7\u05d8',
      'contact.form.submit':     '\u2190 \u05e9\u05dc\u05d7 \u05e4\u05e0\u05d9\u05d9\u05d4',

      /* Case study */
      'cs.section.challenge':    '\u05d4\u05d0\u05ea\u05d2\u05e8',
      'cs.section.approach':     '\u05d2\u05d9\u05e9\u05d4 \u05d4\u05e0\u05d3\u05e1\u05d9\u05ea',
      'cs.section.parametric':   '\u05e4\u05e8\u05de\u05d8\u05e8\u05d9 \u05d5\u05d4\u05e0\u05d3\u05e1\u05d4',
      'cs.section.outcome':      '\u05ea\u05d5\u05e6\u05d0\u05d5\u05ea',
      'cs.section.gallery':      '\u05d2\u05dc\u05e8\u05d9\u05d9\u05ea \u05d4\u05e4\u05e8\u05d5\u05d9\u05e7\u05d8',
      'cs.nav.all-projects':     '\u05d7\u05d6\u05e8\u05d4 \u05dc\u05db\u05dc \u05d4\u05e4\u05e8\u05d5\u05d9\u05e7\u05d8\u05d9\u05dd',
      'cs.nav.next-project':     '\u05d4\u05e4\u05e8\u05d5\u05d9\u05e7\u05d8 \u05d4\u05d1\u05d0',
      'cs.nav.view-case-study':  '\u05e6\u05e4\u05d4 \u05d1\u05de\u05e7\u05e8\u05d4',
      'cs.cta.label':            '\u05de\u05d5\u05db\u05e0\u05d9\u05dd \u05dc\u05d4\u05ea\u05d7\u05d9\u05dc?',
      'cs.cta.heading':          '\u05d4\u05ea\u05d7\u05d9\u05dc\u05d5 \u05e4\u05e8\u05d5\u05d9\u05e7\u05d8 \u05d0\u05d9\u05ea\u05e0\u05d5.',
      'cs.cta.body':             '\u05db\u05dc \u05d7\u05d6\u05d9\u05ea \u05de\u05d5\u05e8\u05db\u05d1\u05ea \u05de\u05ea\u05d7\u05d9\u05dc\u05d4 \u05d1\u05e9\u05d9\u05d7\u05d4. \u05e1\u05e4\u05e8\u05d5 \u05dc\u05e0\u05d5 \u05e2\u05dc \u05d4\u05e4\u05e8\u05d5\u05d9\u05e7\u05d8 \u05d5\u05e0\u05d1\u05d9\u05df \u05d0\u05d9\u05da \u05e0\u05d5\u05db\u05dc \u05dc\u05e2\u05d6\u05d5\u05e8.',
      'cs.fact.system':          '\u05de\u05e2\u05e8\u05db\u05ea',
      'cs.fact.materials':       '\u05d7\u05d5\u05de\u05e8\u05d9\u05dd',
      'cs.fact.role':            '\u05ea\u05e4\u05e7\u05d9\u05d3',
      'cs.media.technical':      '[\u05d0\u05d9\u05d9\u05e8\u05d5\u05e8 \u05d8\u05db\u05e0\u05d9 \u2014 \u05d4\u05dc\u05e7\u05d5\u05d7 \u05d9\u05e1\u05e4\u05e7]',
      'cs.media.parametric':     '[\u05e1\u05e8\u05d8\u05d5\u05df \u05e2\u05d1\u05d5\u05d3\u05ea \u05e4\u05e8\u05de\u05d8\u05e8\u05d9 \u2014 \u05d4\u05dc\u05e7\u05d5\u05d7 \u05d9\u05e1\u05e4\u05e7]',

      /* Footer */
      'footer.copyright':   '\u00a9 2025 \u05dc. \u05d0\u05e4\u05e8\u05d9\u05d9\u05dd \u05d1\u05e2\u05de. \u05db\u05dc \u05d4\u05d6\u05db\u05d5\u05d9\u05d5\u05ea \u05e9\u05de\u05d5\u05e8\u05d5\u05ea.',
      'footer.address':     '\u05e8\u05d7\u05d5\u05d1 \u05e1\u05e7\u05e8\u05d5\u05d1 19, \u05e8\u05d0\u05e9\u05d5\u05df \u05dc\u05e6\u05d9\u05d5\u05df',
      'footer.est':         '\u05e0\u05d5\u05e1\u05d3 1994 \u00b7 \u05e8\u05d0\u05e9\u05d5\u05df \u05dc\u05e6\u05d9\u05d5\u05df, \u05d9\u05e9\u05e8\u05d0\u05dc',

      /* Misc */
      'misc.est':           'נוסד 1994 / ראשון לציון',
      'misc.scroll':        'גלול לחקור'
    }
  };

  /* ----------------------------------------------------------------
     LOCALE ENGINE
  ---------------------------------------------------------------- */
  var STORAGE_KEY = 'efraim_locale';
  var SUPPORTED   = ['en', 'he'];
  var current     = 'en';

  function getStoredLocale() {
    try { return localStorage.getItem(STORAGE_KEY) || 'en'; }
    catch (e) { return 'en'; }
  }

  function storeLocale(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  function translate(lang) {
    var dict = T[lang] || T['en'];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria-label');
      if (dict[key] !== undefined) {
        el.setAttribute('aria-label', dict[key]);
      }
    });
  }

  function updateToggle(lang) {
    var enBtn = document.getElementById('langEN');
    var heBtn = document.getElementById('langHE');

    if (enBtn && heBtn) {
        if (lang === 'en') {
            enBtn.style.color = '#F1A20E';
            heBtn.style.color = '#FFFFFF66'; // or any inactive color
        } else {
            heBtn.style.color = '#F1A20E';
            enBtn.style.color = '#FFFFFF66';
        }
    }
}

  function setLocale(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = 'en';
    current = lang;

    var html = document.documentElement;
    html.lang = lang;
    html.dir  = lang === 'he' ? 'rtl' : 'ltr';

    /* Font weight bump for Hebrew (Heebo needs slightly more weight) */
    if (lang === 'he') {
      html.classList.add('lang-he');
    } else {
      html.classList.remove('lang-he');
    }

    translate(lang);
    updateToggle(lang);
    storeLocale(lang);
  }

  /* ----------------------------------------------------------------
     INITIALISE on DOM ready
  ---------------------------------------------------------------- */
  function init() {
    var locale = getStoredLocale();
    if (SUPPORTED.indexOf(locale) === -1) locale = 'en';
    setLocale(locale);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* ----------------------------------------------------------------
     PUBLIC API
  ---------------------------------------------------------------- */
  window.efraim = window.efraim || {};
  window.efraim.setLocale = setLocale;
  window.efraim.getLocale = function () { return current; };
  window.efraim.t = function (key) {
    return (T[current] || T['en'])[key] || key;
  };

})();
