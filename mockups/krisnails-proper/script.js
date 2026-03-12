const i18n = {
  en: {
    nav_services: 'Services', nav_gallery: 'Gallery', nav_about: 'About', nav_reviews: 'Reviews', nav_faq: 'FAQ', nav_contact: 'Contact',
    hero_eyebrow: 'Swiss precision · editorial elegance',
    hero_title: 'Premium nail artistry in Zürich.',
    hero_lead: 'Quiet luxury manicures and smart pedicures with flawless detail, premium products, and a calm boutique experience.',
    cta_book: 'Book appointment', cta_whatsapp: 'WhatsApp', cta_instagram: 'Instagram DM', cta_call: 'Call',
    services_title: 'Services & prices', svc_1: 'Cuticle care, shaping, polish finish.', svc_2: 'Long-lasting shine with premium gel.', svc_3: 'High-precision dry manicure finish.', svc_4: 'Apparative pedicure, smooth + refined.',
    gallery_title: 'Signature lookbook', gallery_lead: 'Real KrisNails work — clean shaping, healthy structure, and luxury-finish details.', about_title: 'About the artist',
    about_text: 'Kris is a detail-obsessed nail artist focused on healthy nail structure, clean lines, and timeless aesthetics. Every appointment is tailored and never rushed.',
    about_quote: '“Your nails are a quiet signature. They should feel expensive — not loud.”',
    reviews_title: 'Client reviews', ig_lead: 'Real work. Real clients. Follow @krisnails.ch',
    faq1_q: 'How long does an appointment take?', faq1_a: 'Usually 60–120 minutes, depending on service and design complexity.',
    faq2_q: 'How can I book?', faq2_a: 'Via booking form, WhatsApp, Instagram DM, or phone call.',
    faq3_q: 'Do you remove old gel/acrylic?', faq3_a: 'Yes, removal is available and assessed during consultation.',
    location_title: 'Location', book_title: 'Book now',
    form_name: 'Name', form_phone: 'Phone / WhatsApp', form_service: 'Service', form_date: 'Preferred date', form_notes: 'Notes', form_submit: 'Send booking request',
    booked: 'Thanks — your booking request is ready. We will confirm shortly via your preferred contact channel.'
  },
  de: {
    nav_services: 'Leistungen', nav_gallery: 'Galerie', nav_about: 'Über mich', nav_reviews: 'Bewertungen', nav_faq: 'FAQ', nav_contact: 'Kontakt',
    hero_eyebrow: 'Schweizer Präzision · editoriale Eleganz',
    hero_title: 'Premium Nagelkunst in Zürich.',
    hero_lead: 'Quiet-Luxury Maniküre und Smart Pediküre mit perfektem Detail, hochwertigen Produkten und ruhiger Boutique-Atmosphäre.',
    cta_book: 'Termin buchen', cta_whatsapp: 'WhatsApp', cta_instagram: 'Instagram DM', cta_call: 'Anrufen',
    services_title: 'Leistungen & Preise', svc_1: 'Nagelhautpflege, Formgebung, Lack-Finish.', svc_2: 'Langanhaltender Glanz mit Premium Gel.', svc_3: 'Präzise Dry-Maniküre im Smart-Stil.', svc_4: 'Apparative Smart Pediküre, glatt & gepflegt.',
    gallery_title: 'Signature Lookbook', gallery_lead: 'Echte KrisNails Arbeiten — saubere Form, gesunde Struktur und luxuriöses Finish.', about_title: 'Über die Artistin',
    about_text: 'Kris ist eine detailverliebte Nail Artistin mit Fokus auf gesunde Nagelstruktur, klare Linien und zeitlose Ästhetik. Jeder Termin ist individuell und ohne Hektik.',
    about_quote: '„Deine Nägel sind eine leise Signatur. Sie sollen hochwertig wirken – nicht laut.“',
    reviews_title: 'Kundenstimmen', ig_lead: 'Echte Arbeiten. Echte Kundinnen. Folge @krisnails.ch',
    faq1_q: 'Wie lange dauert ein Termin?', faq1_a: 'Meist 60–120 Minuten, je nach Service und Design.',
    faq2_q: 'Wie kann ich buchen?', faq2_a: 'Über das Formular, WhatsApp, Instagram DM oder per Telefon.',
    faq3_q: 'Entfernst du altes Gel/Acryl?', faq3_a: 'Ja, Entfernung ist möglich und wird vor Ort beurteilt.',
    location_title: 'Standort', book_title: 'Jetzt buchen',
    form_name: 'Name', form_phone: 'Telefon / WhatsApp', form_service: 'Service', form_date: 'Wunschtermin', form_notes: 'Notizen', form_submit: 'Buchungsanfrage senden',
    booked: 'Danke — deine Buchungsanfrage ist bereit. Wir bestätigen dir den Termin zeitnah über deinen bevorzugten Kontaktweg.'
  }
};

const applyLang = (lang) => {
  document.documentElement.setAttribute('data-lang', lang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const value = i18n[lang][key];
    if (!value) return;

    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = value;
      return;
    }

    const control = el.querySelector('input, textarea, select');
    if (control) {
      const node = Array.from(el.childNodes).find(n => n.nodeType === Node.TEXT_NODE);
      if (node) node.nodeValue = `${value}`;
      else el.insertBefore(document.createTextNode(value), control);
      return;
    }

    el.textContent = value;
  });
  document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
};

document.querySelectorAll('.lang-btn').forEach(btn => btn.addEventListener('click', () => applyLang(btn.dataset.lang)));

const form = document.getElementById('booking-form');
const msg = document.getElementById('form-msg');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const lang = document.documentElement.getAttribute('data-lang') || 'en';
  msg.textContent = i18n[lang].booked;
  form.reset();
});