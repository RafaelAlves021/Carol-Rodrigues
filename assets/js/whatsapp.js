(() => {
  'use strict';

  const number = '5521996553838';
  const messages = {
    geral: 'Olá, Carol! Conheci seu site e gostaria de saber mais sobre o acompanhamento nutricional.',
    presencial: 'Olá, Carol! Gostaria de informações sobre o atendimento presencial em Campo Grande.',
    online: 'Olá, Carol! Gostaria de conhecer melhor o acompanhamento nutricional online.',
    saude: 'Olá, Carol! Gostaria de saber mais sobre seu acompanhamento nutricional voltado à saúde da mulher.',
    palestras: 'Olá, Carol! Gostaria de informações sobre suas palestras e atividades educativas.',
    agenda: 'Olá, Carol! Conheci seu site e gostaria de agendar uma consulta nutricional.'
  };
  const whatsappUrl = message => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  document.querySelectorAll('[data-whatsapp]').forEach(link => {
    const message = messages[link.dataset.whatsapp];
    if (message) link.href = whatsappUrl(message);
  });

  const form = document.querySelector('#contact-form');
  if (!form) return;

  form.hidden = false;
  const nameInput = form.elements.namedItem('nome');
  nameInput.addEventListener('input', () => nameInput.setCustomValidity(''));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(form);
    const name = fields.get('nome').trim();
    if (!name) {
      nameInput.setCustomValidity('Digite seu nome.');
      nameInput.reportValidity();
      return;
    }

    const message = [
      `Olá, Carol! Meu nome é ${name} e conheci seu site.`,
      `Modalidade: ${fields.get('modalidade')}.`,
      `Assunto: ${fields.get('assunto')}.`
    ].join('\n');

    window.location.assign(whatsappUrl(message));
  });
})();
