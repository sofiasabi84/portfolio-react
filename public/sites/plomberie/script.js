const servicesData = {
  depannage: {
    title: 'Dépannage d\'urgence',
    image: 'https://images.pexels.com/photos/4207892/pexels-photo-4207892.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Nous intervenons rapidement 24h/24 et 7j/7 pour tous vos problèmes de plomberie urgents.',
    details: [
      'Fuite d\'eau importante',
      'Robinet défectueux',
      'Tuyau percé ou éclaté',
      'Canalisation bouchée',
      'Problème de chasse d\'eau',
      'Ballon d\'eau chaude en panne'
    ],
    delay: '30 minutes à 2 heures',
    price: '80€ - 150€ selon intervention',
    included: [
      'Déplacement inclus',
      'Diagnostic complet',
      'Devis sur place',
      'Intervention immédiate',
      'Garantie 2 ans'
    ]
  },
  installation: {
    title: 'Installation sanitaire',
    image: 'https://images.pexels.com/photos/6419128/pexels-photo-6419128.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Installation professionnelle de tous types d\'équipements sanitaires avec garantie.',
    details: [
      'Lavabo et vasque',
      'Baignoire et douche',
      'WC et toilettes',
      'Chauffe-eau électrique/gaz',
      'Robinetterie complète',
      'Évacuation et alimentation'
    ],
    delay: '1 à 3 jours selon équipement',
    price: '200€ - 1500€',
    included: [
      'Fourniture du matériel (option)',
      'Pose et raccordement',
      'Test de fonctionnement',
      'Mise en service',
      'Garantie 2 ans'
    ]
  },
  renovation: {
    title: 'Rénovation salle de bain',
    image: 'https://images.pexels.com/photos/834892/pexels-photo-834892.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Rénovation complète de votre salle de bain clé en main avec nos artisans qualifiés.',
    details: [
      'Démolition de l\'ancien',
      'Plomberie et évacuation',
      'Électricité aux normes',
      'Carrelage mural et sol',
      'Installation sanitaires',
      'Menuiserie et finitions'
    ],
    delay: '1 à 2 semaines',
    price: '3000€ - 15000€',
    included: [
      'Étude et plans 3D',
      'Coordination des corps de métiers',
      'Fourniture et pose',
      'Nettoyage du chantier',
      'Garantie décennale'
    ]
  },
  'chauffe-eau': {
    title: 'Chauffe-eau',
    image: 'https://images.pexels.com/photos/8486960/pexels-photo-8486960.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Spécialistes du chauffe-eau : installation, remplacement, réparation et entretien.',
    details: [
      'Chauffe-eau électrique',
      'Chauffe-eau à gaz',
      'Ballon thermodynamique',
      'Détartrage préventif',
      'Changement de résistance',
      'Réglage et optimisation'
    ],
    delay: '2 à 4 heures',
    price: '400€ - 1200€',
    included: [
      'Dépose de l\'ancien (si remplacement)',
      'Installation du nouveau',
      'Raccordement eau et électricité',
      'Mise en chauffe et tests',
      'Garantie 2 ans'
    ]
  },
  debouchage: {
    title: 'Débouchage',
    image: 'https://images.pexels.com/photos/4207706/pexels-photo-4207706.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Débouchage professionnel avec équipement spécialisé et caméra d\'inspection.',
    details: [
      'Évier et lavabo',
      'Toilettes et WC',
      'Douche et baignoire',
      'Canalisation principale',
      'Inspection vidéo',
      'Curage haute pression'
    ],
    delay: '1 à 3 heures',
    price: '90€ - 250€',
    included: [
      'Diagnostic avec caméra',
      'Débouchage mécanique ou chimique',
      'Nettoyage des canalisations',
      'Conseils préventifs',
      'Garantie 6 mois'
    ]
  },
  fuite: {
    title: 'Réparation de fuite',
    image: 'https://images.pexels.com/photos/5691551/pexels-photo-5691551.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Détection et réparation rapide de toutes fuites d\'eau apparentes ou cachées.',
    details: [
      'Détection de fuite',
      'Fuite sur canalisation',
      'Fuite de robinetterie',
      'Fuite de chasse d\'eau',
      'Remplacement de joints',
      'Changement de tuyauterie'
    ],
    delay: '1 à 4 heures',
    price: '120€ - 400€',
    included: [
      'Recherche de fuite',
      'Réparation ou remplacement',
      'Test d\'étanchéité',
      'Conseils d\'entretien',
      'Garantie 2 ans'
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initScrollEffects();
  initModal();
  initContactForm();
  initSmoothScroll();
});

function initNavigation() {
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      nav.classList.toggle('active');
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      navLinks.forEach(l => l.classList.remove('active'));
      e.target.classList.add('active');

      if (nav.classList.contains('active')) {
        nav.classList.remove('active');
      }
    });
  });

  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 100;
      const sectionId = section.getAttribute('id');
      const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(l => l.classList.remove('active'));
        if (navLink) {
          navLink.classList.add('active');
        }
      }
    });
  });
}

function initScrollEffects() {
  const scrollTopBtn = document.getElementById('scrollTop');
  const header = document.querySelector('.header');

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      scrollTopBtn.classList.add('show');
    } else {
      scrollTopBtn.classList.remove('show');
    }

    if (window.pageYOffset > 50) {
      header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    } else {
      header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

function initModal() {
  const modal = document.getElementById('modal');
  const modalClose = document.querySelector('.modal-close');

  window.openModal = (serviceId) => {
    const service = servicesData[serviceId];
    if (!service) return;

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
      <h2 style="color: var(--primary-color); margin-bottom: 1.5rem;">${service.title}</h2>

      <img src="${service.image}" alt="${service.title}"
           style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px; margin-bottom: 1.5rem;">

      <p style="color: var(--text-light); font-size: 1.1rem; line-height: 1.8; margin-bottom: 2rem;">
        ${service.description}
      </p>

      <div style="background: var(--bg-light); padding: 1.5rem; border-radius: 8px; margin-bottom: 2rem;">
        <h3 style="color: var(--text-dark); margin-bottom: 1rem;">Prestations incluses</h3>
        <ul style="list-style: none; padding: 0;">
          ${service.details.map(detail => `
            <li style="padding: 0.5rem 0; color: var(--text-dark); border-bottom: 1px solid var(--border-color);">
              ✓ ${detail}
            </li>
          `).join('')}
        </ul>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 2rem;">
        <div style="background: white; border: 2px solid var(--primary-color); padding: 1.5rem; border-radius: 8px;">
          <h4 style="color: var(--primary-color); margin-bottom: 0.5rem;">⏱️ Délai</h4>
          <p style="color: var(--text-dark); font-weight: 600;">${service.delay}</p>
        </div>
        <div style="background: white; border: 2px solid var(--primary-color); padding: 1.5rem; border-radius: 8px;">
          <h4 style="color: var(--primary-color); margin-bottom: 0.5rem;">💶 Tarif</h4>
          <p style="color: var(--text-dark); font-weight: 600;">${service.price}</p>
        </div>
      </div>

      <div style="background: #e8f4f8; padding: 1.5rem; border-radius: 8px; margin-bottom: 2rem;">
        <h3 style="color: var(--text-dark); margin-bottom: 1rem;">Ce qui est inclus</h3>
        <ul style="list-style: none; padding: 0;">
          ${service.included.map(item => `
            <li style="padding: 0.5rem 0; color: var(--text-dark);">
              ✅ ${item}
            </li>
          `).join('')}
        </ul>
      </div>

      <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
        <a href="#contact" class="btn btn-primary" style="flex: 1; text-align: center; min-width: 200px;" onclick="closeModal()">
          Demander un devis
        </a>
        <a href="tel:0612345678" class="btn btn-secondary" style="flex: 1; text-align: center; min-width: 200px; background: var(--secondary-color); color: white; border: none;">
          Appeler maintenant
        </a>
      </div>
    `;

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  };

  window.closeModal = () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  };

  modalClose.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
      closeModal();
    }
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = {
      name: document.getElementById('name').value,
      phone: document.getElementById('phone').value,
      email: document.getElementById('email').value,
      service: document.getElementById('service').value,
      message: document.getElementById('message').value
    };

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;

    submitBtn.textContent = 'Envoi en cours...';
    submitBtn.disabled = true;

    setTimeout(() => {
      console.log('Demande de contact:', formData);

      alert(`Merci ${formData.name} !\n\nVotre demande a été envoyée avec succès.\nNous vous recontacterons dans les plus brefs délais au ${formData.phone}.`);

      form.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 1500);
  });

  const inputs = form.querySelectorAll('input, textarea, select');
  inputs.forEach(input => {
    input.addEventListener('focus', function() {
      this.parentElement.style.transform = 'scale(1.02)';
      this.parentElement.style.transition = 'transform 0.2s ease';
    });

    input.addEventListener('blur', function() {
      this.parentElement.style.transform = 'scale(1)';
    });
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === '') return;

      e.preventDefault();

      const target = document.querySelector(href);
      if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, {
  threshold: 0.1
});

document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('.service-card, .pricing-card, .contact-item');

  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});
