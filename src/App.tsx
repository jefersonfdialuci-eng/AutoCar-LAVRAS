/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Car, 
  Search, 
  MapPin, 
  Clock, 
  Phone, 
  Mail, 
  Star, 
  ShieldCheck, 
  Calculator, 
  MessageSquare, 
  Instagram, 
  Facebook, 
  Youtube,
  Heart, 
  Scale, 
  Filter, 
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  TrendingDown,
  Sparkles,
  Award,
  ArrowUpRight,
  Zap,
  Maximize2
} from 'lucide-react';

import { Vehicle, Lead, FinancingRequest, CompanySettings, Brand } from './types';
import { 
  INITIAL_VEHICLES, 
  INITIAL_LEADS, 
  INITIAL_FINANCING_APPS, 
  DEFAULT_COMPANY, 
  BRANDS_LIST, 
  CATEGORIES_LIST,
  FUEL_TYPES,
  TRANSMISSION_TYPES
} from './mockData';

import AdminDashboard from './components/AdminDashboard';
import VehicleDetails from './components/VehicleDetails';
import Comparator from './components/Comparator';

export default function App() {
  
  /* ---------------------- STATE SYNCHRONIZATION ---------------------- */
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => {
    const saved = localStorage.getItem('pm_vehicles');
    return saved ? JSON.parse(saved) : INITIAL_VEHICLES;
  });

  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('pm_leads');
    return saved ? JSON.parse(saved) : INITIAL_LEADS;
  });

  const [financingApps, setFinancingApps] = useState<FinancingRequest[]>(() => {
    const saved = localStorage.getItem('pm_financing');
    return saved ? JSON.parse(saved) : INITIAL_FINANCING_APPS;
  });

  const [company, setCompany] = useState<CompanySettings>(() => {
    const saved = localStorage.getItem('pm_company');
    return saved ? JSON.parse(saved) : DEFAULT_COMPANY;
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('pm_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [brands, setBrands] = useState<Brand[]>(() => {
    const saved = localStorage.getItem('pm_brands');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    return BRANDS_LIST.map(name => ({
      name,
      visible: true
    }));
  });

  const [selectedCompared, setSelectedCompared] = useState<string[]>([]);

  // Persistent syncing
  useEffect(() => {
    localStorage.setItem('pm_vehicles', JSON.stringify(vehicles));
  }, [vehicles]);

  useEffect(() => {
    localStorage.setItem('pm_leads', JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem('pm_financing', JSON.stringify(financingApps));
  }, [financingApps]);

  useEffect(() => {
    localStorage.setItem('pm_company', JSON.stringify(company));
  }, [company]);

  useEffect(() => {
    localStorage.setItem('pm_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('pm_brands', JSON.stringify(brands));
  }, [brands]);

  // Dynamic Injection of Facebook Pixel, Google Tag Manager and Google Analytics scripts
  useEffect(() => {
    // 1. Remove any previous dynamic tracking scripts
    const previousScripts = document.querySelectorAll('[data-tracking]');
    previousScripts.forEach(el => el.remove());

    // 2. Google Analytics ID Injection
    if (company.googleAnalyticsId) {
      const gaId = company.googleAnalyticsId.trim();
      if (gaId && gaId !== 'G-XXXXXXXXXX') {
        const gaScript = document.createElement('script');
        gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
        gaScript.async = true;
        gaScript.setAttribute('data-tracking', 'ga-js');
        document.head.appendChild(gaScript);

        const gaInitScript = document.createElement('script');
        gaInitScript.text = `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `;
        gaInitScript.setAttribute('data-tracking', 'ga-init');
        document.head.appendChild(gaInitScript);
      }
    }

    // Helper to safely execute scripts contained inside arbitrary pasted HTML text
    const injectCustomScriptHTML = (htmlString: string, type: string) => {
      if (!htmlString || !htmlString.trim()) return;

      const trimmed = htmlString.trim();
      
      // If it's a full block of HTML (contains script tags), we extract and instantiate standard script elements
      if (trimmed.includes('<script')) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(`<div>${trimmed}</div>`, 'text/html');
        const scriptTags = doc.querySelectorAll('script');
        
        scriptTags.forEach((s, idx) => {
          const newScript = document.createElement('script');
          newScript.setAttribute('data-tracking', `${type}-${idx}`);
          
          if (s.src) {
            newScript.src = s.src;
            if (s.async) newScript.async = true;
            if (s.defer) newScript.defer = true;
          } else {
            newScript.text = s.textContent || '';
          }
          document.head.appendChild(newScript);
        });
      } else {
        // If it's just raw ID or script code payload, load it directly
        const newScript = document.createElement('script');
        newScript.setAttribute('data-tracking', `${type}-raw`);
        newScript.text = trimmed;
        document.head.appendChild(newScript);
      }
    };

    // 3. Facebook Pixel Script Injection
    if (company.pixelMetaCode) {
      // Prior to running any pixel script, ensure 'fbq' helper is safely stubbed or initialized on window
      const fbInitScript = document.createElement('script');
      fbInitScript.setAttribute('data-tracking', 'fb-helper-stub');
      fbInitScript.text = `
        if (!window.fbq) {
          window._fbq = window.fbq = function() {
            window.fbq.callMethod ? window.fbq.callMethod.apply(window.fbq, arguments) : window.fbq.queue.push(arguments);
          };
          window.fbq.push = window.fbq;
          window.fbq.loaded = true;
          window.fbq.version = '2.0';
          window.fbq.queue = [];
        }
      `;
      document.head.appendChild(fbInitScript);

      const pixelCode = company.pixelMetaCode.trim();
      if (/^\d+$/.test(pixelCode)) {
        // It's just a raw ID! Set up the init and standard PageView
        const scriptEl = document.createElement('script');
        scriptEl.setAttribute('data-tracking', 'fb-pixel-id-init');
        scriptEl.text = `
          fbq('init', '${pixelCode}');
          fbq('track', 'PageView');
        `;
        document.head.appendChild(scriptEl);
      } else {
        // It's a custom script snippet
        injectCustomScriptHTML(pixelCode, 'fb-pixel');
      }

      // Automatically append the underlying library link if not already included in user script
      if (!pixelCode.includes('fbevents.js')) {
        const fbScriptSource = document.createElement('script');
        fbScriptSource.src = 'https://connect.facebook.net/en_US/fbevents.js';
        fbScriptSource.async = true;
        fbScriptSource.setAttribute('data-tracking', 'fb-js-lib');
        document.head.appendChild(fbScriptSource);
      }
    }

    // 4. Google Tag Manager Script Injection
    if (company.googleTagManagerCode) {
      injectCustomScriptHTML(company.googleTagManagerCode, 'gtm');
    }
  }, [company]);

  // Page View Counter increment once per reload session
  useEffect(() => {
    const incremented = sessionStorage.getItem('pm_visit_tracked');
    if (!incremented) {
      const nextTotal = (company.totalVisits || 45280) + 1;
      setCompany(prev => ({ ...prev, totalVisits: nextTotal }));
      sessionStorage.setItem('pm_visit_tracked', 'true');
    }
  }, []);

  /* ---------------------- NAVIGATION STATUS ---------------------- */
  const [currentSection, setCurrentSection] = useState<'home' | 'vehicle' | 'comparator' | 'admin'>('home');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);

  /* ---------------------- SEARCH AND FILTER FORMS ---------------------- */
  const [searchText, setSearchText] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('Todas');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [selectedFuel, setSelectedFuel] = useState('Todas');
  const [selectedTransmission, setSelectedTransmission] = useState('Todas');
  const [maxPriceFilter, setMaxPriceFilter] = useState<number>(1200000);
  const [sortBy, setSortBy] = useState<'recente' | 'maior-preco' | 'menor-preco' | 'mais-visto'>('recente');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Real-time counting, sorting and sliding of brands
  const brandScrollRef = React.useRef<HTMLDivElement>(null);
  
  const brandCounts = React.useMemo(() => {
    const counts: Record<string, number> = {};
    vehicles.forEach(v => {
      const b = v.brand;
      counts[b] = (counts[b] || 0) + 1;
    });
    return counts;
  }, [vehicles]);

  const activeBrands = React.useMemo(() => {
    // Sort brands so that active ones with more inventory appear first
    return brands
      .filter(b => b.visible)
      .map(b => b.name)
      .sort((x, y) => (brandCounts[y] || 0) - (brandCounts[x] || 0));
  }, [brands, brandCounts]);

  const getBrandInitials = (b: string) => {
    if (!b) return '';
    if (b.length <= 2) return b.toUpperCase();
    if (b.toLowerCase() === 'mercedes-benz') return 'MB';
    if (b.toLowerCase() === 'land rover') return 'LR';
    if (b.toLowerCase() === 'aston martin') return 'AM';
    return b.substring(0, 2).toUpperCase();
  };

  const scrollBrands = (direction: 'left' | 'right') => {
    if (brandScrollRef.current) {
      const scrollAmount = 320;
      brandScrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // General Store Contact Form state for physical visit
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [visitorDay, setVisitorDay] = useState('');
  const [visitorSubmitted, setVisitorSubmitted] = useState(false);

  // Favorite handler
  const handleToggleFavorite = (id: string) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(f => f !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  // Compare Handler
  const handleToggleCompare = (id: string) => {
    if (selectedCompared.includes(id)) {
      setSelectedCompared(selectedCompared.filter(c => c !== id));
    } else {
      if (selectedCompared.length >= 3) {
        alert('Você já selecionou o limite máximo de 3 veículos para comparar lado a lado!');
        return;
      }
      setSelectedCompared([...selectedCompared, id]);
    }
  };

  const clearCompared = () => {
    setSelectedCompared([]);
  };

  // Switch to specific car detail page and count views
  const handleSelectVehicle = (id: string) => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      try {
        navigator.vibrate(8);
      } catch (e) {
        // Safe check for iframe permission restrictions
      }
    }
    const updated = vehicles.map(v => {
      if (v.id === id) {
        return { ...v, views: (v.views || 0) + 1 };
      }
      return v;
    });
    setVehicles(updated);
    setSelectedVehicleId(id);
    setCurrentSection('vehicle');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Form lead submission helpers
  const handleAddLead = (newLead: Lead) => {
    setLeads([newLead, ...leads]);
  };

  const handleAddFinancing = (newApp: FinancingRequest) => {
    setFinancingApps([newApp, ...financingApps]);
  };

  const handleVisitorBook = (e: React.FormEvent) => {
    e.preventDefault();
    if(!visitorName || !visitorPhone){
      alert('Preencha os campos obrigatórios!');
      return;
    }
    const physicalLead: Lead = {
      id: `lead-visit-${Date.now()}`,
      clientName: visitorName,
      whatsapp: visitorPhone,
      message: `[Visita Presencial Agendada] Inteção de visita no dia ${visitorDay || 'Não especificado'}.`,
      type: 'Formulário',
      status: 'Novo',
      createdAt: new Date().toISOString()
    };
    handleAddLead(physicalLead);
    setVisitorSubmitted(true);
    setVisitorName('');
    setVisitorPhone('');
    setVisitorDay('');
  };

  /* ---------------------- PROCESSING SEARCH FILTERS ---------------------- */
  const searchedVehicles = vehicles.filter(v => {
    // Hide drafts from public view unless admin is logged
    if (v.status === 'Rascunho') return false;

    const brandMatch = selectedBrand === 'Todas' || v.brand === selectedBrand;
    const catMatch = selectedCategory === 'Todas' || v.category === selectedCategory;
    const fuelMatch = selectedFuel === 'Todas' || v.fuel === selectedFuel;
    const transMatch = selectedTransmission === 'Todas' || v.transmission === selectedTransmission;
    const priceMatch = v.price <= maxPriceFilter;
    
    const text = `${v.brand} ${v.model} ${v.version} ${v.color}`.toLowerCase();
    const searchMatch = !searchText.trim() || text.includes(searchText.toLowerCase());

    return brandMatch && catMatch && fuelMatch && transMatch && priceMatch && searchMatch;
  });

  // Sort search results
  const sortedVehicles = [...searchedVehicles].sort((a,b) => {
    if (sortBy === 'maior-preco') return b.price - a.price;
    if (sortBy === 'menor-preco') return a.price - b.price;
    if (sortBy === 'mais-visto') return (b.views || 0) - (a.views || 0);
    // Mas recente is default
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  // Featured vehicles extraction
  const featuredVehicles = vehicles.filter(v => v.isFeatured && v.status === 'Disponível');

  // Currently viewed vehicle data for details page
  const activeVehicle = vehicles.find(v => v.id === selectedVehicleId);
  const relatedVehicles = activeVehicle
    ? vehicles.filter(v => v.id !== activeVehicle.id && (v.brand === activeVehicle.brand || v.category === activeVehicle.category) && v.status === 'Disponível')
    : [];

  const comparedVehicleObjects = vehicles.filter(v => selectedCompared.includes(v.id));

  return (
    <div className="bg-background min-h-screen text-[#e5e2e1] font-sans antialiased selection:bg-primary selection:text-black">
      
      {/* ---------------------- DYNAMIC VISUAL COLORS INJECTION ---------------------- */}
      <style>{`
        :root {
          --color-primary: ${company.primaryColor || '#D4AF37'} !important;
          --color-accent: ${company.primaryColor || '#D4AF37'} !important;
        }
        body, 
        .bg-background, 
        .bg-\\[\\#131313\\], 
        .bg-\\[\\#131212\\], 
        .bg-\\[\\#050505\\],
        .bg-gradient-to-br.from-\\[\\#1c1a16\\].to-\\[\\#2b2518\\] {
          background-color: ${company.backgroundColor || '#050505'} !important;
        }
        /* Override primary button and text color variables */
        span.text-primary,
        span.text-\\[\\#f2ca50\\],
        span.text-\\[\\#ffe088\\],
        span.text-accent,
        div.text-primary,
        button.text-primary,
        .text-primary {
          color: ${company.primaryColor || '#D4AF37'} !important;
        }
        .bg-primary {
          background-color: ${company.primaryColor || '#D4AF37'} !important;
          color: ${company.backgroundColor || '#050505'} !important;
        }
        p.text-primary,
        li.text-primary,
        header.text-primary,
        h2.text-primary,
        h4.text-primary,
        h1.text-primary {
          color: ${company.primaryColor || '#D4AF37'} !important;
        }
        .border-primary {
          border-color: ${company.primaryColor || '#D4AF37'} !important;
        }
        .hover\\:bg-\\[\\#d4af37\\]:hover,
        .hover\\:bg-primary:hover,
        .hover\\:bg-gold-600:hover {
          background-color: ${company.primaryColor || '#D4AF37'}dd !important;
        }
        .bg-[#1c1b1b],
        .bg-surface,
        .bg-[#121214] {
          background-color: ${company.secondaryColor || '#121214'} !important;
        }
        /* New custom headers & footers overrides */
        #navbar-loja,
        nav.bg-\\[\\#1c1b1b\\],
        footer.bg-\\[\\#111113\\],
        .bg-header {
          background-color: ${company.headerColor || '#1c1b1b'} !important;
        }
        /* New custom text color overrides */
        body,
        .text-\\[\\#e5e2e1\\],
        .text-on-surface {
          color: ${company.textColor || '#e5e2e1'} !important;
        }
      `}</style>
      
      {/* ---------------------- TOP NAVIGATION BAR ---------------------- */}
      <nav id="navbar-loja" className="bg-[#1c1b1b] border-b border-outline-variant/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setCurrentSection('home'); clearCompared(); }}>
            {company.logo ? (
              <img src={company.logo} alt={company.name} className="h-9 max-w-[150px] object-contain rounded" onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }} />
            ) : null}
            <span className="text-xl font-display font-black tracking-widest text-[#f2ca50] flex items-center gap-1 uppercase">
              {company.name ? (
                <>
                  {company.name.split(' ')[0]} <span className="text-white">{company.name.split(' ').slice(1).join(' ') || ''}</span>
                </>
              ) : (
                <>PREMIUM <span className="text-white">MOTORS</span></>
              )}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6 text-xs uppercase font-black tracking-widest text-on-surface-variant">
            <button 
              onClick={() => { setCurrentSection('home'); clearCompared(); }} 
              className={`hover:text-primary transition-colors cursor-pointer ${currentSection === 'home' ? 'text-primary border-b-2 border-primary pb-1' : ''}`}
            >
              Vitrine
            </button>
            <button 
              onClick={() => {
                if(selectedCompared.length === 0){
                  alert('Sua grade de comparação está vazia! Adicione veículos clicando no botão "Comparar Lado a Lado" na listagem.');
                } else {
                  setCurrentSection('comparator');
                }
              }} 
              className={`hover:text-primary transition-colors cursor-pointer flex items-center gap-1.5 ${currentSection === 'comparator' ? 'text-primary border-b-2 border-primary pb-1' : ''}`}
            >
              Comparador ({selectedCompared.length})
            </button>
            <button 
              onClick={() => {
                const el = document.getElementById('secao-bento-marketing');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }} 
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Financiamentos
            </button>
            <button 
              onClick={() => {
                const el = document.getElementById('sobre-e-visita-loja');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }} 
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Nossa Loja
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => setCurrentSection('admin')}
              className="bg-[#2a2a2d]/40 hover:bg-[#2e2e30] border border-outline-variant/35 text-xs font-bold text-primary py-2 px-3 rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
            >
              <ShieldCheck size={14} /> Painel Administrativo
            </button>
          </div>

        </div>
      </nav>

      {/* ---------------------- PAGE RENDERING ENGINE ---------------------- */}
      
      {/* A. HOME VIEW */}
      {currentSection === 'home' && (
        <div className="space-y-12 pb-16">
          
          {/* Hero Banner header Section */}
          <div className="relative aspect-[21/9] md:h-[520px] w-full flex items-center justify-center overflow-hidden">
            <img 
              src={company.coverImage} 
              alt="Premium motors showroom layout banner" 
              className="absolute inset-0 w-full h-full object-cover scale-102 brightness-40 leading-none"
            />
            {/* Ambient vignette layers */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-black/20 to-black/35 pointer-events-none"></div>

            <motion.div 
              className="relative z-10 text-center space-y-4 px-4 max-w-4xl"
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
            >
              <span className="p-3 bg-primary/10 border border-primary/25 rounded-full inline-flex text-primary mb-2 animate-pulse">
                <Sparkles size={24} />
              </span>
              <h1 className="text-4xl md:text-6xl font-display font-black tracking-tight text-white leading-none uppercase">
                SEU PRÓXIMO CARRO ESTÁ AQUI
              </h1>
              <p className="text-sm md:text-lg text-on-surface-variant font-medium tracking-wide">
                Procedência garantida, laudo cautelar aprovado e taxas imbatíveis divididas no boleto ou cartão.
              </p>

              {/* Fast Search input trigger */}
              <div className="max-w-2xl mx-auto pt-4 relative">
                <div className="bg-[#1c1b1b] p-2 rounded-xl flex items-center shadow-2xl border border-outline-variant/15">
                  <Search className="text-on-surface-variant/70 ml-2" size={18} />
                  <input 
                    type="text" 
                    value={searchText}
                    onChange={e => setSearchText(e.target.value)}
                    placeholder="Buscar por Marca, Modelo ou Detalhe... (Ex: Porsche, Sedan)"
                    className="w-full bg-transparent text-sm text-on-surface px-3 py-2 focus:outline-none placeholder:text-on-surface-variant/40"
                  />
                  <button 
                    onClick={() => {
                      const el = document.getElementById('catalogo-completo');
                      if(el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-primary hover:bg-[#d4af37] text-black text-xs font-black px-5 py-2.5 rounded-lg shrink-0 uppercase tracking-wider cursor-pointer"
                  >
                    Filtrar Estoque
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Quick horizontal selectors for Brands */}
          <motion.div 
            className="max-w-7xl mx-auto px-4 space-y-4"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-center md:text-left">
                <span className="text-[10px] text-primary uppercase font-black tracking-widest block mb-0.5">MARCAS DISPONÍVEIS</span>
                <h3 className="text-xl md:text-2xl font-display font-black text-white uppercase tracking-tight">Buscar por Fabricante</h3>
              </div>
              
              {/* Other brands instant dropdown selector */}
              <div className="flex items-center gap-2 bg-[#1c1b1b] px-3.5 py-1.5 rounded-xl border border-outline-variant/15 text-xs">
                <span className="text-on-surface-variant font-medium">Ver tudo:</span>
                <select
                  value={selectedBrand}
                  onChange={(e) => {
                    setSelectedBrand(e.target.value);
                    const el = document.getElementById('catalogo-completo');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-transparent text-primary font-black uppercase tracking-wider outline-none cursor-pointer focus:ring-0"
                >
                  <option value="Todas" className="bg-[#131313] text-white">Todas as {brands.filter(b => b.visible).length} marcas</option>
                  {brands.filter(b => b.visible).map(b => (
                    <option key={b.name} value={b.name} className="bg-[#131313] text-white">
                      {b.name} {brandCounts[b.name] ? `(${brandCounts[b.name]} no estoque)` : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Slider track of Brands with custom monograms and exact counts */}
            <div className="relative group/carousel">
              {/* Left Arrow Button */}
              <button
                type="button"
                onClick={() => scrollBrands('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-10 p-2.5 rounded-full bg-black/90 hover:bg-black text-primary border border-outline-variant/30 hover:border-primary/40 shadow-2xl transition-all hover:scale-105 cursor-pointer opacity-0 group-hover/carousel:opacity-100 duration-200"
              >
                <ChevronLeft size={16} />
              </button>

              <div 
                ref={brandScrollRef}
                className="flex items-center gap-3 overflow-x-auto py-3 px-1 scrollbar-none no-scrollbar snap-x scroll-smooth select-none"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {/* Reset Option (Todas as Marcas) */}
                <motion.button
                  type="button"
                  onClick={() => {
                    setSelectedBrand('Todas');
                    const el = document.getElementById('catalogo-completo');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className={`flex flex-col items-center justify-center min-w-[100px] md:min-w-[110px] aspect-square rounded-2xl border transition-all cursor-pointer p-3 text-center shrink-0 snap-center select-none ${
                    selectedBrand === 'Todas' 
                      ? 'bg-gradient-to-br from-[#2a271d] to-[#12110c] border-primary shadow-[0_4px_20px_rgba(242,202,80,0.15)] ring-1 ring-primary/40' 
                      : 'bg-[#1c1b1b] border-[#252525] hover:border-[#383838] hover:bg-[#202020]'
                  }`}
                >
                  <div className={`w-11 h-11 rounded-full flex items-center justify-center font-display font-black text-xs tracking-wider uppercase mb-2 shadow-inner border transition-all ${
                    selectedBrand === 'Todas' 
                      ? 'bg-primary text-black border-primary' 
                      : 'bg-[#252525] text-on-surface-variant border-outline-variant/10 hover:bg-[#323232]'
                  }`}>
                    ALL
                  </div>
                  <span className={`text-[10px] tracking-wider font-extrabold uppercase ${selectedBrand === 'Todas' ? 'text-primary font-black' : 'text-on-surface'}`}>
                    Todas
                  </span>
                  <span className="text-[8px] font-mono text-on-surface-variant/70 mt-0.5">
                    {vehicles.length} carros
                  </span>
                </motion.button>

                {/* Map of Active Brands */}
                {activeBrands.map(b => {
                  const isActive = selectedBrand === b;
                  const count = brandCounts[b] || 0;
                  const initials = getBrandInitials(b);
                  const brandObj = brands.find(br => br.name.toLowerCase() === b.toLowerCase());
                  const logo = brandObj?.logo;
                  
                  return (
                    <motion.button
                      key={b}
                      type="button"
                      onClick={() => {
                        setSelectedBrand(b);
                        const el = document.getElementById('catalogo-completo');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      className={`flex flex-col items-center justify-center min-w-[100px] md:min-w-[110px] aspect-square rounded-2xl border transition-all cursor-pointer p-3 text-center shrink-0 snap-center select-none ${
                        isActive 
                          ? 'bg-gradient-to-br from-[#2a271d] to-[#12110c] border-primary shadow-[0_4px_20px_rgba(242,202,80,0.15)] ring-1 ring-primary/40' 
                          : 'bg-[#1c1b1b] border-[#252525] hover:border-[#383838] hover:bg-[#202020]'
                      }`}
                    >
                      <div className={`w-11 h-11 rounded-full flex items-center justify-center font-display font-black text-[13px] tracking-wider mb-2 shadow-inner transition-colors border border-outline-variant/10 duration-200 overflow-hidden ${
                        isActive 
                          ? 'bg-primary text-black border-primary' 
                          : 'bg-[#252525] text-primary border border-primary/20 hover:border-primary/40'
                      }`}>
                        {logo ? (
                          <img src={logo} referrerPolicy="no-referrer" alt={b} className="w-full h-full object-contain p-2" />
                        ) : (
                          initials
                        )}
                      </div>
                      <span className={`text-[10px] tracking-wider font-semibold truncate w-full px-1 ${isActive ? 'text-primary font-black' : 'text-on-surface'}`}>
                        {b}
                      </span>
                      <span className="text-[8px] font-mono text-on-surface-variant/70 mt-0.5">
                        {count} {count === 1 ? 'carro' : 'carros'}
                      </span>
                    </motion.button>
                  );
                })}

                {/* If some inactive brands are in list, show them cleanly as greyed badges at the end or show a nice help */}
                {activeBrands.length === 0 && (
                  <div className="col-span-full py-4 text-center text-xs text-on-surface-variant">
                    Nenhuma marca ativa carregada ainda. Adicione carros no painel!
                  </div>
                )}
              </div>

              {/* Right Arrow Button */}
              <button
                type="button"
                onClick={() => scrollBrands('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-10 p-2.5 rounded-full bg-black/90 hover:bg-black text-primary border border-outline-variant/30 hover:border-primary/40 shadow-2xl transition-all hover:scale-105 cursor-pointer opacity-0 group-hover/carousel:opacity-100 duration-200"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>

          {/* B. FEATURED SHOWCASE / DESTAQUES */}
          {featuredVehicles.length > 0 && (
            <motion.div 
              className="max-w-7xl mx-auto px-4 space-y-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-xs uppercase font-extrabold text-[#ffe088] tracking-widest flex items-center gap-1">
                    <Sparkles size={12} /> Curadoria Exclusiva
                  </span>
                  <h2 className="text-2xl md:text-3xl font-display font-black text-on-surface uppercase tracking-tight">Veículos em Destaque</h2>
                </div>
                <span className="text-xs text-on-surface-variant font-medium">Modelos selecionados a dedo</span>
              </div>

              {/* Grid map of featured cars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {featuredVehicles.map((v, index) => (
                  <motion.div 
                    key={v.id} 
                    onClick={() => handleSelectVehicle(v.id)}
                    className="bg-[#1c1b1b] border border-[#2e2d2d] hover:border-primary/45 rounded-2xl overflow-hidden group flex flex-col justify-between transition-all shadow hover:shadow-primary/5 cursor-pointer relative"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    whileHover={{ y: -6, scale: 1.018 }}
                    whileTap={{ scale: 0.965 }}
                  >
                    <div className="relative aspect-video overflow-hidden bg-black shrink-0">
                      <img 
                        src={v.images[v.mainImageIndex || 0] || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400'} 
                        alt={v.model} 
                        className="w-full h-full object-cover group-hover:scale-103 transition-all duration-300"
                      />
                      <div className="absolute top-2 left-2 flex gap-1">
                        <span className="bg-primary text-black font-black text-[9px] px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-0.5">
                          ⭐ DESTAQUE
                        </span>
                      </div>
                    </div>

                    <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <h4 className="font-display font-bold text-base text-on-surface group-hover:text-primary transition-colors truncate">{v.model}</h4>
                        <p className="text-xs text-on-surface-variant truncate">{v.version}</p>
                      </div>

                      <div className="flex justify-between items-center text-xs text-on-surface-variant">
                        <span>{v.year}</span>
                        <span className="font-semibold">{v.mileage.toLocaleString('pt-BR')} km</span>
                      </div>

                      <div className="pt-2 border-t border-outline-variant/10 flex items-center justify-between">
                        <div>
                          <span className="text-[9px] text-on-surface-variant block uppercase font-bold">À VISTA</span>
                          <span className="text-lg font-bold text-[#f2ca50] font-mono">
                            R$ {v.price.toLocaleString('pt-BR')}
                          </span>
                        </div>

                        <span className="text-[10px] font-black text-primary hover:underline uppercase flex items-center gap-1">
                          VER CARRO <ArrowUpRight size={10} />
                        </span>
                      </div>
                    </div>

                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* C. GENERAL CATALOG & FILTER FLOW */}
          <div id="catalogo-completo" className="max-w-7xl mx-auto px-4 space-y-6">
            
            {/* Header section with sort trigger */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-outline-variant/10 pb-4">
              <div>
                <span className="text-primary text-xs uppercase font-extrabold tracking-widest block mb-1">Nosso Acervo Completo</span>
                <h2 className="text-3xl font-display font-black text-on-surface uppercase tracking-tight">Todos os Automóveis de Estoque</h2>
              </div>

              {/* Search Criteria Filters block form */}
              <div className="flex flex-wrap gap-2 w-full md:w-auto justify-start md:justify-end">
                <button 
                  onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                  className="bg-[#1c1b1b] text-on-surface border border-outline-variant/30 text-xs font-bold py-2 px-3.5 rounded-lg flex items-center gap-1.5 focus:outline-none"
                >
                  <SlidersHorizontal size={14} /> Filtros {showAdvancedFilters ? 'Ocultar' : 'Exibir'}
                </button>

                <select 
                  value={sortBy} 
                  onChange={e => setSortBy(e.target.value as any)}
                  className="bg-[#1c1b1b] border border-outline-variant/30 text-[11px] font-bold py-2 px-3.5 rounded-lg text-on-surface focus:outline-none"
                >
                  <option value="recente">Mais Recentes</option>
                  <option value="maior-preco">Maior Preço</option>
                  <option value="menor-preco">Menor Preço</option>
                  <option value="mais-visto">Mais Populares</option>
                </select>
              </div>
            </div>

            {/* Expanded Advanced filter choices block */}
            {showAdvancedFilters && (
              <div className="p-5 bg-[#1c1b1b] rounded-2xl border border-outline-variant/20 grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
                
                <div>
                  <label className="block text-on-surface-variant font-bold uppercase tracking-wider mb-1.5">Selecionar Categoria</label>
                  <select 
                    value={selectedCategory} 
                    onChange={e => setSelectedCategory(e.target.value)}
                    className="w-full bg-[#131313] border-b border-outline px-2.5 py-1.5 rounded focus:outline-none text-on-surface text-xs"
                  >
                    <option value="Todas">Todas as categorias</option>
                    {CATEGORIES_LIST.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-on-surface-variant font-bold uppercase tracking-wider mb-1.5">Tipo Combustível</label>
                  <select 
                    value={selectedFuel} 
                    onChange={e => setSelectedFuel(e.target.value)}
                    className="w-full bg-[#131313] border-b border-outline px-2.5 py-1.5 rounded focus:outline-none text-on-surface text-xs"
                  >
                    <option value="Todas">Todos os combustíveis</option>
                    {FUEL_TYPES.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-on-surface-variant font-bold uppercase tracking-wider mb-1.5">Câmbio Transmissão</label>
                  <select 
                    value={selectedTransmission} 
                    onChange={e => setSelectedTransmission(e.target.value)}
                    className="w-full bg-[#131313] border-b border-outline px-2.5 py-1.5 rounded focus:outline-none text-on-surface text-xs"
                  >
                    <option value="Todas">Todas as transmissões</option>
                    {TRANSMISSION_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>

                <div>
                  <div className="flex justify-between font-bold uppercase tracking-wider mb-1">
                    <span className="text-on-surface-variant">Preço Máximo:</span>
                    <span className="text-primary font-mono font-black">R$ {maxPriceFilter.toLocaleString('pt-BR')}</span>
                  </div>
                  <input 
                    type="range" 
                    min={50000} 
                    max={1200000} 
                    step={10000}
                    value={maxPriceFilter}
                    onChange={e => setMaxPriceFilter(Number(e.target.value))}
                    className="w-full accent-primary bg-[#131313] rounded-lg cursor-pointer"
                  />
                </div>

                <div className="sm:col-span-4 flex justify-between items-center pt-2 border-t border-outline-variant/10 text-[11px]">
                  <span className="text-on-surface-variant italic">Configurações de busca dinâmica salvas localmente</span>
                  <button 
                    onClick={() => {
                      setSelectedBrand('Todas');
                      setSelectedCategory('Todas');
                      setSelectedFuel('Todas');
                      setSelectedTransmission('Todas');
                      setMaxPriceFilter(1200000);
                      setSearchText('');
                    }}
                    className="text-primary font-bold hover:underline cursor-pointer uppercase"
                  >
                    Limpar Todos os Parâmetros
                  </button>
                </div>

              </div>
            )}

            {/* Standard vehicles search response listing */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedVehicles.map((car, idx) => {
                const isCompared = selectedCompared.includes(car.id);
                return (
                  <motion.div 
                    key={car.id} 
                    className="bg-[#1c1b1b] border border-[#2e2d2d] hover:border-primary/40 rounded-2xl overflow-hidden group flex flex-col justify-between transition-all"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{ duration: 0.4, delay: (idx % 6) * 0.05 }}
                    whileHover={{ y: -6, scale: 1.018 }}
                    whileTap={{ scale: 0.965 }}
                  >
                    <div className="relative aspect-video overflow-hidden bg-black shrink-0 cursor-pointer" onClick={() => handleSelectVehicle(car.id)}>
                      <img 
                        src={car.images[car.mainImageIndex || 0] || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400'} 
                        alt={car.model} 
                        className="w-full h-full object-cover group-hover:scale-102 transition-all duration-300"
                      />
                      
                      {/* Brand Label block in thumbnail corner */}
                      <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
                        <span className="bg-black/80 backdrop-blur-md text-[#ffe088] font-black text-[9px] px-2 py-0.5 rounded uppercase tracking-wider">
                          {car.brand}
                        </span>
                        {car.status === 'Vendido' && (
                          <span className="bg-[#b71c1c] text-white font-bold text-[9px] px-2 py-0.5 rounded uppercase font-display">
                            VENDIDO
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-4 space-y-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <div className="flex justify-between items-start gap-2">
                          <h4 
                            onClick={() => handleSelectVehicle(car.id)}
                            className="font-display font-bold text-base text-on-surface group-hover:text-primary transition-colors cursor-pointer truncate"
                          >
                            {car.model}
                          </h4>
                          
                          {/* Heart wishlist */}
                          <button 
                            type="button" 
                            onClick={(e) => { e.stopPropagation(); handleToggleFavorite(car.id); }}
                            className="text-on-surface-variant hover:text-error transition-colors"
                          >
                            <Heart size={14} className={favorites.includes(car.id) ? 'fill-error text-error' : ''} />
                          </button>
                        </div>
                        <p className="text-xs text-on-surface-variant truncate font-medium">{car.version || 'Premium High-line'}</p>
                      </div>

                      {/* Micro Specs specs list */}
                      <div className="grid grid-cols-3 gap-2 py-2 border-t border-b border-outline-variant/10 text-[10px] font-bold text-on-surface-variant text-center uppercase">
                        <div>
                          <span className="block text-on-surface-variant/50 text-[8px]">ANO</span>
                          <span className="text-on-surface">{car.year}</span>
                        </div>
                        <div>
                          <span className="block text-on-surface-variant/50 text-[8px]">MILAGEM</span>
                          <span className="text-on-surface">{car.mileage.toLocaleString('pt-BR')} km</span>
                        </div>
                        <div>
                          <span className="block text-on-surface-variant/50 text-[8px]">CÂMBIO</span>
                          <span className="text-on-surface text-[9px] truncate block">{car.transmission}</span>
                        </div>
                      </div>

                      {/* Prices and dynamic action buttons */}
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-[9px] text-on-surface-variant block uppercase font-black">À Vista</span>
                          <span className="text-xl font-bold font-mono text-[#f2ca50]">
                            R$ {car.price.toLocaleString('pt-BR')}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          {/* Selector sidebar comparing trigger */}
                          <button 
                            onClick={() => handleToggleCompare(car.id)}
                            className={`px-2.5 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all tracking-wider cursor-pointer ${
                              isCompared ? 'bg-primary text-[#3c2f00]' : 'bg-[#2a2a2d] text-on-surface hover:bg-[#353538]'
                            }`}
                          >
                            {isCompared ? '✓ Comparando' : 'Comparar'}
                          </button>

                          <button 
                            onClick={() => handleSelectVehicle(car.id)}
                            className="p-1 px-3 bg-gradient-to-r from-primary to-primary text-black font-black text-[11px] rounded-lg hover:scale-102 flex items-center gap-1 uppercase font-display cursor-pointer"
                          >
                            Detalhes
                          </button>
                        </div>
                      </div>
                    </div>

                  </motion.div>
                );
              })}
              {sortedVehicles.length === 0 && (
                <div className="col-span-full py-16 text-center space-y-2 bg-[#1c1b1b] rounded-2xl border border-dashed border-outline-variant/30">
                  <p className="text-sm text-on-surface-variant font-medium">Nenhum automóvel corresponde aos filtros selecionados.</p>
                  <button 
                    onClick={() => {
                      setSelectedBrand('Todas');
                      setSelectedCategory('Todas');
                      setSelectedFuel('Todas');
                      setSelectedTransmission('Todas');
                      setMaxPriceFilter(1200000);
                      setSearchText('');
                    }}
                    className="text-xs text-primary font-bold hover:underline uppercase"
                  >
                    Resetar Filtros
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* D. MODERN BENTO GRID MARKETING & FINANCING BANNER */}
          <div id="secao-bento-marketing" className="max-w-7xl mx-auto px-4 space-y-8 pt-8">
            <h2 className="text-2xl md:text-3xl font-display font-black text-on-surface uppercase tracking-tight text-center">
              A Escolha Premium nº 1 do Mercado
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Box 1: Pre-financing simulator prompt */}
              <div className="md:col-span-8 bg-gradient-to-br from-[#1c1a16] to-[#2b2518] p-6 md:p-8 rounded-3xl border border-[#ffe088]/20 flex flex-col justify-between gap-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
                
                <div className="space-y-4">
                  <span className="p-3 rounded-xl bg-primary/10 border border-primary/25 text-primary self-start inline-flex">
                    <Calculator size={20} />
                  </span>
                  
                  <div className="space-y-2">
                    <h3 className="text-2xl md:text-3xl font-display font-black text-white uppercase tracking-tight leading-none">Financiamento sem Burocracia</h3>
                    <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed max-w-xl">
                      Aprovamos sua ficha cadastral online em menos de 30 minutos com score simplificado. Preparamos planos flexíveis em até 60 parcelas fixas via boleto.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
                  <button 
                    onClick={() => {
                      if(vehicles.length > 0) {
                        handleSelectVehicle(vehicles[0].id);
                        setTimeout(() => {
                          const el = document.getElementById('navbar-loja');
                          if(el) el.scrollIntoView({ behavior: 'smooth' });
                        }, 500);
                      }
                    }}
                    className="px-6 py-3 bg-primary hover:bg-[#d4af37] text-black font-extrabold text-xs uppercase tracking-wider rounded-xl cursor-pointer"
                  >
                    Simular Ficha por um Carro
                  </button>
                  <span className="text-[11px] text-on-surface-variant font-medium">Parceria direta com os bancos: Itaú, Santander, Safra e Bradesco.</span>
                </div>
              </div>

              {/* Box 2: Testimonials rotation list */}
              <div className="md:col-span-4 bg-[#1c1b1b] p-6 rounded-3xl border border-outline-variant/15 flex flex-col justify-between gap-6">
                <div>
                  <span className="text-primary text-xs font-bold uppercase tracking-wider block mb-1">Avaliações Clientes</span>
                  <h3 className="text-xl font-display font-black text-on-surface uppercase tracking-tight">O que dizem sobre nós</h3>
                  
                  <div className="mt-4 space-y-4">
                    <div className="space-y-1">
                      <div className="flex text-primary gap-0.5">
                        <Star size={12} className="fill-current" />
                        <Star size={12} className="fill-current" />
                        <Star size={12} className="fill-current" />
                        <Star size={12} className="fill-current" />
                        <Star size={12} className="fill-current" />
                      </div>
                      <p className="text-xs font-semibold text-on-surface-variant italic">"Atendimento fantástico, comprei meu Porsche e recebi em Curitiba na minha garagem com reboque fechado impecável."</p>
                      <span className="text-[10px] text-on-surface font-bold block uppercase">— Fernando Almeida, SP</span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex text-primary gap-0.5">
                        <Star size={12} className="fill-current" />
                        <Star size={12} className="fill-current" />
                        <Star size={12} className="fill-current" />
                        <Star size={12} className="fill-current" />
                        <Star size={12} className="fill-current" />
                      </div>
                      <p className="text-xs font-semibold text-on-surface-variant italic">"A melhor avaliação do meu usado na troca. Negociação transparente."</p>
                      <span className="text-[10px] text-on-surface font-bold block uppercase">— Juliana Mendes, RJ</span>
                    </div>
                  </div>
                </div>

                <div className="text-[10px] text-[#81c784] font-bold uppercase tracking-wider flex items-center gap-1.5 pt-2 border-t border-outline-variant/10">
                  <span className="w-1.5 h-1.5 bg-[#81c784] rounded-full animate-ping"></span>
                  Mais de 1.200 famílias felizes
                </div>
              </div>

            </div>
          </div>

          {/* E. ABOUT US & INTERACTIVE VISIT MAP CARD */}
          <div id="sobre-e-visita-loja" className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8">
            
            <div className="lg:col-span-7 space-y-6">
              <span className="text-primary text-xs uppercase font-extrabold tracking-widest block">Sobre Nossa Loja de Carros</span>
              <h2 className="text-3xl md:text-4xl font-display font-black text-on-surface uppercase tracking-tight leading-none">
                Atendimento personalizado e especializado com excelência
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed font-sans">
                {company.description} Venha nos visitar presencialmente, temos café expresso italiano e espaço climatizado reservado para você tomar a decisão mais importante para seu novo estilo de vida.
              </p>

              {/* Physical Visit address specifications list info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-on-surface-variant">
                <div className="p-3.5 bg-[#1c1b1b] rounded-xl border border-outline-variant/15 flex items-start gap-3">
                  <MapPin className="text-primary mt-0.5 shrink-0" size={16} />
                  <div>
                    <span className="text-on-surface block font-bold">Endereço de Showroom</span>
                    <p className="text-xs text-on-surface-variant font-medium mt-1">{company.address}</p>
                    <a href={company.googleMapsLink} target="_blank" referrerPolicy="no-referrer" className="text-primary text-[10px] font-bold hover:underline uppercase inline-block mt-2">Como Chegar via Maps →</a>
                  </div>
                </div>

                <div className="p-3.5 bg-[#1c1b1b] rounded-xl border border-outline-variant/15 flex items-start gap-3">
                  <Clock className="text-primary mt-0.5 shrink-0" size={16} />
                  <div>
                    <span className="text-on-surface block font-bold">Horários de Showroom</span>
                    <p className="text-xs text-on-surface-variant font-medium mt-1">{company.workingHours}</p>
                    <span className="text-[10px] text-[#ffe088] font-bold uppercase inline-block mt-2">Visitas agendadas têm prioridade</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#1c1b1b] p-6 rounded-3xl border border-outline-variant/15 space-y-4">
              <h3 className="text-lg font-bold font-display text-on-surface uppercase tracking-wider border-b border-outline-variant/10 pb-2">Agendar Cautela de Visita</h3>
              
              {!visitorSubmitted ? (
                <form onSubmit={handleVisitorBook} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Seu Nome WhatsApp</label>
                    <input 
                      type="text" 
                      value={visitorName}
                      onChange={e => setVisitorName(e.target.value)}
                      placeholder="Fernando de Souza"
                      className="w-full bg-[#131313] border-b border-outline text-xs text-on-surface p-2 rounded focus:outline-none focus:border-primary"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Whatsapp</label>
                      <input 
                        type="text" 
                        value={visitorPhone}
                        onChange={e => setVisitorPhone(e.target.value)}
                        placeholder="11988887766"
                        className="w-full bg-[#131313] border-b border-outline text-xs text-on-surface p-2 rounded focus:outline-none focus:border-primary"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Melhor Dia de Visita</label>
                      <input 
                        type="text" 
                        value={visitorDay}
                        onChange={e => setVisitorDay(e.target.value)}
                        placeholder="Ex: Sábado às 10h"
                        className="w-full bg-[#131313] border-b border-outline text-xs text-on-surface p-2 rounded focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-[#d4af37] text-[#1a1400] font-black text-xs py-3 rounded-lg uppercase tracking-wider cursor-pointer"
                  >
                    AGENDAR VISITA COMPROMISSO
                  </button>
                </form>
              ) : (
                <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl space-y-2 text-center text-xs">
                  <Star className="text-primary mx-auto" size={24} />
                  <h4 className="text-on-surface font-bold uppercase text-sm">RESERVADO COM SUCESSO</h4>
                  <p className="text-on-surface-variant">Sua visita foi agendada! Nosso concierge enviará uma confirmação pelo WhatsApp informado.</p>
                </div>
              )}
            </div>

          </div>

        </div>
      )}

      {/* B. DETAILED VEHICLE PAGE */}
      {currentSection === 'vehicle' && activeVehicle && (
        <VehicleDetails 
          vehicle={activeVehicle}
          relatedVehicles={relatedVehicles}
          company={company}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onBack={() => { setCurrentSection('home'); clearCompared(); }}
          onSelectVehicle={handleSelectVehicle}
          onAddLead={handleAddLead}
          onAddFinancing={handleAddFinancing}
        />
      )}

      {/* C. COMPARATIVE OVERVIEW TABLE */}
      {currentSection === 'comparator' && (
        <Comparator 
          selectedVehicles={comparedVehicleObjects}
          onRemove={(id) => setSelectedCompared(selectedCompared.filter(v => v !== id))}
          onClear={clearCompared}
          onClose={() => setCurrentSection('home')}
          onSelectVehicle={handleSelectVehicle}
          companyWhatsApp={company.whatsapp}
        />
      )}

      {/* D. PRIVATE ADMINISTRATOR CONTROL PANELS */}
      {currentSection === 'admin' && (
        <AdminDashboard 
          vehicles={vehicles}
          onUpdateVehicles={(updatedList) => setVehicles(updatedList)}
          leads={leads}
          onUpdateLeads={(updatedLeads) => setLeads(updatedLeads)}
          financingApps={financingApps}
          onUpdateFinancingApps={(updatedFin) => setFinancingApps(updatedFin)}
          company={company}
          onUpdateCompany={(updatedComp) => setCompany(updatedComp)}
          onClose={() => { setCurrentSection('home'); clearCompared(); }}
          brands={brands}
          onUpdateBrands={setBrands}
        />
      )}

      {/* ---------------------- STATIC DRAWER COMPRATIVE SELECTOR BAR ---------------------- */}
      {selectedCompared.length > 0 && currentSection === 'home' && (
        <div className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 lg:w-96 bg-[#1a1a1c] border-2 border-primary/45 rounded-2xl p-4 shadow-2xl z-40 space-y-3 animate-fade-in">
          <div className="flex justify-between items-center pb-2 border-b border-outline-variant/10">
            <div className="flex items-center gap-1.5">
              <Scale size={16} className="text-primary animate-pulse" />
              <span className="text-xs uppercase font-black text-on-surface tracking-wider">Comparador Ativo ({selectedCompared.length}/3)</span>
            </div>
            <button onClick={clearCompared} className="text-[10px] text-error font-bold uppercase hover:underline cursor-pointer">Limpar</button>
          </div>

          <div className="space-y-2 max-h-32 overflow-y-auto">
            {comparedVehicleObjects.map((car) => (
              <div key={car.id} className="flex items-center justify-between gap-2 p-1.5 bg-[#131212] rounded-lg">
                <div className="flex items-center gap-2 min-w-0">
                  <img src={car.images[car.mainImageIndex || 0]} alt="Mini preview shadow" className="w-8 h-6 object-cover bg-black rounded" />
                  <span className="text-xs text-on-surface font-semibold truncate uppercase">{car.brand} {car.model}</span>
                </div>
                <button 
                  onClick={() => setSelectedCompared(selectedCompared.filter(v => v !== car.id))}
                  className="text-on-surface-variant hover:text-error transition-colors p-1"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <button 
            onClick={() => setCurrentSection('comparator')}
            className="w-full bg-primary hover:bg-[#d4af37] text-black font-extrabold text-xs uppercase p-2.5 rounded-lg tracking-wider block text-center shadow cursor-pointer"
          >
            COMPRAR VEÍCULOS AGORA
          </button>
        </div>
      )}

      {/* ---------------------- FLOATING WHATSAPP CHAT CONTACT CTA ---------------------- */}
      <a 
        href={`https://api.whatsapp.com/send?phone=55${company.whatsapp.replace(/\D/g, '')}&text=Olá ${company.name}! Visitei o site de veículos e gostaria de agendar uma consulta presencial com o gerente.`}
        target="_blank"
        referrerPolicy="no-referrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#1ebd53] hover:scale-105 transition-all text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center"
        title="Fale Conosco pelo WhatsApp"
      >
        <span className="relative flex h-3 w-3 absolute top-0 right-0 -mt-1 -mr-1">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
        </span>
        <MessageSquare size={26} strokeWidth={2.5} className="fill-current text-[#25D366] p-0.5" />
      </a>

      {/* ---------------------- INSTITUTIONAL RENDER FOOTER ---------------------- */}
      <footer className="bg-[#0b0b0b] border-t border-outline-variant/15 text-on-surface-variant text-xs py-12 px-4 shrink-0">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <h4 className="font-display font-black text-lg text-white tracking-widest uppercase">
              {company.name ? (
                <>
                  {company.name.split(' ')[0]} <span className="text-primary font-bold">{company.name.split(' ').slice(1).join(' ') || ''}</span>
                </>
              ) : (
                <>PREMIUM <span className="text-primary font-bold">MOTORS</span></>
              )}
            </h4>
            <p className="text-xs text-on-surface-variant/80 max-w-sm leading-relaxed">
              {company.description || "Consórcio, compra, venda e consignação inteligente de esportivos e importados de alto padrão."}
            </p>
            <div className="flex gap-3 pt-1">
              {company.instagram && (
                <a 
                  href={company.instagram.startsWith('http') ? company.instagram : `https://instagram.com/${company.instagram.replace('@', '')}`} 
                  target="_blank" 
                  referrerPolicy="no-referrer" 
                  className="text-on-surface-variant hover:text-primary transition-colors duration-200"
                  title="Instagram"
                >
                  <Instagram size={18} />
                </a>
              )}
              {company.facebook && (
                <a 
                  href={company.facebook.startsWith('http') ? company.facebook : `https://facebook.com/${company.facebook}`} 
                  target="_blank" 
                  referrerPolicy="no-referrer" 
                  className="text-on-surface-variant hover:text-primary transition-colors duration-200"
                  title="Facebook"
                >
                  <Facebook size={18} />
                </a>
              )}
              {company.youtube && (
                <a 
                  href={company.youtube.startsWith('http') ? company.youtube : `https://youtube.com/user/${company.youtube}`} 
                  target="_blank" 
                  referrerPolicy="no-referrer" 
                  className="text-on-surface-variant hover:text-primary transition-colors duration-200"
                  title="YouTube"
                >
                  <Youtube size={18} />
                </a>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-xs text-on-surface uppercase tracking-widest pb-1 border-b border-white/5 inline-block">Navegação</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => { setCurrentSection('home'); }} className="hover:text-primary hover:underline block text-left">Vitrine de Estoque</button></li>
              <li><button onClick={() => { setCurrentSection('admin'); }} className="hover:text-primary hover:underline block text-left">Acesso Administrativo</button></li>
              <li><button onClick={() => { if(selectedCompared.length > 0) setCurrentSection('comparator'); }} className="hover:text-primary hover:underline block text-left">Comparador de Especificações</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-xs text-primary uppercase tracking-widest pb-1 border-b border-white/5 inline-block">Atendimento ao Cliente</h4>
            <p className="leading-relaxed text-xs">
              Telefone: {company.phone}<br />
              Email: {company.email}<br />
              WhatsApp: {company.whatsapp}
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-[10px] text-on-surface-variant/70 leading-relaxed uppercase">
              {company.name || "PREMIUM MOTORS"}<br />
              CNPJ: 12.345.678/0001-90<br />
              {company.address || "Brooklin, São Paulo - SP"}
            </p>
            <p className="text-[9px] text-on-surface-variant/50 pt-2">
              Desenvolvido de forma moderna, limpa e responsiva para o motor do buscador Google e Meta Ads em conformidade com as diretrizes do portal.
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-white/5 text-center text-[10px] text-on-surface-variant/35">
          Copyright © 2026 {company.name || "Premium Motors"}. Todos os direitos reservados.
        </div>
      </footer>

    </div>
  );
}
