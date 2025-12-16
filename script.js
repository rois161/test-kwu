import { shopInfo, equipment, catalog } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  renderNavigation();
  renderHero();
  renderEquipment();
  renderCatalog();
  renderContact();
  renderFooter();
  setupInteractions();
  setupAnimations();
});

function renderNavigation() {
  const nav = document.getElementById('navigation');
  nav.innerHTML = `
    <div class="container mx-auto px-4 flex justify-between items-center">
      <div class="flex items-center gap-2 cursor-pointer" onclick="document.getElementById('home').scrollIntoView({behavior: 'smooth'})">
        <div class="bg-primary p-2 rounded-xl text-white">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>
        </div>
        <span class="font-display font-bold text-xl md:text-2xl text-foreground">
          ${shopInfo.name}
        </span>
      </div>

      <!-- Desktop Menu -->
      <div class="hidden md:flex gap-8">
        <button onclick="document.getElementById('home').scrollIntoView({behavior: 'smooth'})" class="font-body font-medium text-lg text-foreground/80 hover:text-primary transition-colors">Beranda</button>
        <button onclick="document.getElementById('specs').scrollIntoView({behavior: 'smooth'})" class="font-body font-medium text-lg text-foreground/80 hover:text-primary transition-colors">Peralatan</button>
        <button onclick="document.getElementById('catalog').scrollIntoView({behavior: 'smooth'})" class="font-body font-medium text-lg text-foreground/80 hover:text-primary transition-colors">Katalog</button>
        <button onclick="document.getElementById('contact').scrollIntoView({behavior: 'smooth'})" class="font-body font-medium text-lg text-foreground/80 hover:text-primary transition-colors">Kontak</button>
      </div>

      <!-- Mobile Toggle -->
      <button id="menu-toggle" class="md:hidden p-2 text-foreground">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
      </button>
    </div>

    <!-- Mobile Menu -->
    <div id="mobile-menu" class="hidden md:hidden absolute top-full left-0 w-full bg-white border-t border-border shadow-lg p-4 flex flex-col gap-4">
        <button onclick="mobileNav('#home')" class="text-left font-body font-medium text-lg p-2 hover:bg-muted rounded-lg">Beranda</button>
        <button onclick="mobileNav('#specs')" class="text-left font-body font-medium text-lg p-2 hover:bg-muted rounded-lg">Peralatan</button>
        <button onclick="mobileNav('#catalog')" class="text-left font-body font-medium text-lg p-2 hover:bg-muted rounded-lg">Katalog</button>
        <button onclick="mobileNav('#contact')" class="text-left font-body font-medium text-lg p-2 hover:bg-muted rounded-lg">Kontak</button>
    </div>
  `;
}

function renderHero() {
  const hero = document.getElementById('home');
  hero.innerHTML = `
    <div class="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
      <div class="space-y-6 text-center md:text-left z-10 animate-in-view">
        <span class="inline-block px-4 py-2 rounded-full bg-accent text-accent-foreground font-bold text-sm tracking-wider uppercase mb-2 shadow-sm">
          Buka Setiap Hari!
        </span>
        <h1 class="text-5xl md:text-7xl font-display font-bold leading-tight text-foreground">
          Print Tugas? <br/>
          <span class="text-primary">Beres Sekejap!</span>
        </h1>
        <p class="text-xl md:text-2xl text-muted-foreground font-body max-w-lg mx-auto md:mx-0">
          ${shopInfo.description}
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
          <button 
            onclick="document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' })"
            class="px-8 py-4 bg-primary text-white font-bold rounded-2xl shadow-lg hover:bg-primary/90 hover:scale-105 transition-all cursor-pointer"
          >
            Lihat Katalog
          </button>
          <button 
            onclick="document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })"
            class="px-8 py-4 bg-white text-foreground border-2 border-border font-bold rounded-2xl shadow-sm hover:border-primary hover:text-primary transition-all cursor-pointer"
          >
            Hubungi Kami
          </button>
        </div>
      </div>

      <div class="relative z-10 flex justify-center animate-in-view" style="transition-delay: 0.2s">
        <div class="relative">
          <div class="absolute -inset-4 bg-secondary/50 rounded-[3rem] rotate-6 blur-xl -z-10"></div>
          <img 
            src="images/hero_illustration_of_a_cute_photocopy_shop.png" 
            alt="CopyPrint Express Shop" 
            class="w-full max-w-[500px] object-contain drop-shadow-2xl rounded-3xl"
          />
        </div>
      </div>
    </div>

    <!-- Decorative Blobs -->
    <div class="absolute top-20 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -z-0"></div>
    <div class="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-0"></div>

    <div 
      class="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground cursor-pointer animate-bounce"
      onclick="document.getElementById('specs').scrollIntoView({ behavior: 'smooth' })"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>
    </div>
  `;
}

function renderEquipment() {
  const section = document.getElementById('specs');
  const container = section.querySelector('.grid');
  
  equipment.forEach((item, index) => {
    const specsHtml = Object.entries(item.specs).map(([key, value]) => `
      <li class="flex justify-between items-center border-b border-dashed border-gray-200 pb-2 last:border-0">
        <span class="text-muted-foreground capitalize font-medium">${key}</span>
        <span class="font-bold text-foreground">${value}</span>
      </li>
    `).join('');

    const card = document.createElement('div');
    card.className = 'animate-in-view';
    card.style.transitionDelay = `${index * 0.2}s`;
    card.innerHTML = `
      <div class="h-full border-2 border-transparent hover:border-secondary hover:shadow-xl transition-all duration-300 overflow-hidden group bg-slate-50 rounded-xl">
        <div class="h-48 flex items-center justify-center p-6 bg-white relative overflow-hidden">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-50 to-transparent opacity-50"></div>
          <img 
            src="${item.image}" 
            alt="${item.name}"
            class="h-full w-auto object-contain drop-shadow-md group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        <div class="p-6">
          <div class="text-sm font-bold text-primary mb-1 uppercase tracking-wide">${item.type}</div>
          <h3 class="font-display text-2xl font-bold mb-4 leading-none">${item.name}</h3>
          <ul class="space-y-3">
            ${specsHtml}
          </ul>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function renderCatalog() {
  const container = document.getElementById('catalog-list');
  
  catalog.forEach((item, index) => {
    const isEven = index % 2 === 0;
    const row = document.createElement('div');
    row.className = `flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-16 items-center animate-in-view`;
    
    row.innerHTML = `
      <div class="w-full md:w-1/2 relative group cursor-pointer" onclick="openModal(${item.id})">
        <div class="absolute inset-0 rounded-3xl transform rotate-3 group-hover:rotate-6 transition-transform duration-500 ${isEven ? 'bg-primary/20' : 'bg-accent/20'}"></div>
        <div class="relative bg-white p-4 rounded-3xl shadow-xl overflow-hidden aspect-[4/3]">
           <img 
            src="${item.image}" 
            alt="${item.title}"
            class="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
          />
          <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-2xl">
            <span class="text-white font-bold text-lg px-6 py-2 border-2 border-white rounded-full">
              Lihat Detail
            </span>
          </div>
        </div>
      </div>

      <div class="w-full md:w-1/2 text-center md:text-left space-y-6">
        <div class="inline-block px-4 py-1 rounded-full bg-white border border-border text-foreground font-bold shadow-sm">
          ${item.price}
        </div>
        <h3 class="text-4xl font-display font-bold text-foreground">
          ${item.title}
        </h3>
        <p class="text-xl text-muted-foreground leading-relaxed">
          ${item.description}
        </p>
        <button 
          onclick="openModal(${item.id})"
          class="inline-flex items-center justify-center rounded-full px-8 font-bold text-lg h-14 bg-foreground text-background hover:bg-primary hover:text-white transition-colors cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
          Deskripsi Lengkap
        </button>
      </div>
    `;
    container.appendChild(row);
  });
}

function renderContact() {
  const container = document.getElementById('contact-content');
  container.innerHTML = `
    <div class="bg-foreground text-white rounded-[3rem] p-8 md:p-16 overflow-hidden relative shadow-2xl">
      <div class="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
      <div class="absolute bottom-0 left-0 w-64 h-64 bg-secondary rounded-full blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2"></div>

      <div class="grid md:grid-cols-2 gap-12 relative z-10">
        <div class="space-y-8">
          <div>
            <h2 class="text-4xl md:text-5xl font-display font-bold mb-4">
              Yuk, Mampir! 👋
            </h2>
            <p className="text-white/80 text-lg max-w-md">
              Kami siap membantu kebutuhan cetak mencetakmu. Datang langsung atau konsultasi via WhatsApp dulu juga boleh!
            </p>
          </div>

          <div class="space-y-6">
            <div class="flex items-start gap-4">
              <div class="bg-white/10 p-3 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" class="text-primary" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div>
                <h4 class="font-bold text-lg">Alamat</h4>
                <p className="text-white/80">${shopInfo.address}</p>
              </div>
            </div>

            <div class="flex gap-4">
              <a href="https://wa.me/${shopInfo.phone}" target="_blank" rel="noopener noreferrer" class="bg-[#25D366] hover:bg-[#128C7E] text-white border-0 h-12 rounded-xl px-6 font-bold w-full md:w-auto inline-flex items-center justify-center transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" class="mr-2" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                Chat WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div class="h-80 md:h-auto bg-white/5 rounded-3xl overflow-hidden border border-white/10 p-2">
          <iframe 
            src="${"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.7977298745805!2d110.78993640000002!3d-6.7944485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e70dcb37ef84d01%3A0x2444fee529269334!2sFotokopi%20Warna%20Al-Huda%20Jetak!5e0!3m2!1sid!2sid!4v1765896656220!5m2!1sid!2sid"}" 
            width="100%" 
            height="100%" 
            style="border: 0; border-radius: 1.5rem;" 
            allowFullScreen="true" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            class="grayscale hover:grayscale-0 transition-all duration-500"
          ></iframe>
        </div>
      </div>
    </div>
  `;
}

function renderFooter() {
  const footer = document.getElementById('footer');
  const year = new Date().getFullYear();
  footer.innerHTML = `
    <div class="container mx-auto px-4 text-center">
      <p class="font-display font-bold text-xl mb-2">${shopInfo.name}</p>
      <p class="text-muted-foreground text-sm">
        &copy; ${year} ${shopInfo.name}. All rights reserved.
      </p>
      <div class="flex justify-center gap-4 mt-6">
         <a href="${shopInfo.instagram}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center rounded-full border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-3 text-sm font-medium transition-colors">
           <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
           Instagram
         </a>
         <a href="${shopInfo.tiktok}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center rounded-full border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-3 text-sm font-medium transition-colors">
           <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg>
           TikTok
         </a>
      </div>
    </div>
  `;
}

function setupInteractions() {
  // Mobile Nav Toggle
  const toggleBtn = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  
  toggleBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  window.mobileNav = (href) => {
    document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
    mobileMenu.classList.add('hidden');
  };

  // Sticky Nav
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navigation');
    if (window.scrollY > 50) {
      nav.classList.add('bg-white/90', 'backdrop-blur-md', 'shadow-sm', 'py-2');
      nav.classList.remove('bg-transparent', 'py-4');
    } else {
      nav.classList.remove('bg-white/90', 'backdrop-blur-md', 'shadow-sm', 'py-2');
      nav.classList.add('bg-transparent', 'py-4');
    }
  });

  // Modal Close
  window.closeModal = () => {
    document.getElementById('modal').classList.add('hidden');
  };

  // Modal Open
  window.openModal = (id) => {
    const item = catalog.find(c => c.id === id);
    if (!item) return;

    const modal = document.getElementById('modal');
    const modalContent = document.getElementById('modal-content-dynamic');
    
    modalContent.innerHTML = `
      <div class="h-48 bg-secondary/30 relative overflow-hidden">
        <img 
          src="${item.image}" 
          alt="${item.title}" 
          class="w-full h-full object-cover opacity-80"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-white to-transparent"></div>
      </div>
      <div class="p-8 pt-2">
        <div class="mb-4">
          <h2 class="text-3xl font-display font-bold mb-2">${item.title}</h2>
          <p class="text-lg font-medium text-primary">${item.price}</p>
        </div>
        <div class="mt-6">
          <p class="text-muted-foreground text-lg leading-relaxed">
            ${item.fullDescription}
          </p>
        </div>
        <div class="mt-8 flex justify-end">
          <button onclick="closeModal()" class="inline-flex items-center justify-center rounded-xl px-6 py-2 bg-primary text-white font-bold hover:bg-primary/90 transition-colors">
            Tutup
          </button>
        </div>
      </div>
    `;
    modal.classList.remove('hidden');
  };
}

function setupAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animate-in-view').forEach((el) => {
    observer.observe(el);
  });
}
