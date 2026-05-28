/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  Phone, 
  Check, 
  DollarSign, 
  Calendar, 
  Milestone, 
  Settings2, 
  Fuel, 
  Palette,
  Calculator,
  User,
  CheckCircle,
  Clock,
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Vehicle, CompanySettings, FinancingRequest, Lead } from '../types';

interface VehicleDetailsProps {
  vehicle: Vehicle;
  relatedVehicles: Vehicle[];
  company: CompanySettings;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onBack: () => void;
  onSelectVehicle: (id: string) => void;
  onAddLead: (lead: Lead) => void;
  onAddFinancing: (req: FinancingRequest) => void;
}

export default function VehicleDetails({
  vehicle,
  relatedVehicles,
  company,
  favorites,
  onToggleFavorite,
  onBack,
  onSelectVehicle,
  onAddLead,
  onAddFinancing
}: VehicleDetailsProps) {
  const isFavorite = favorites.includes(vehicle.id);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);
  const [shareFeedback, setShareFeedback] = useState<string>('');

  // Lightbox view state
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);

  const handlePrevPhoto = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setActivePhotoIndex((prev) => (prev === 0 ? vehicle.images.length - 1 : prev - 1));
  };

  const handleNextPhoto = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setActivePhotoIndex((prev) => (prev === vehicle.images.length - 1 ? 0 : prev + 1));
  };

  // Keyboard navigation shortcuts
  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setActivePhotoIndex((prev) => (prev === 0 ? vehicle.images.length - 1 : prev - 1));
      } else if (e.key === 'ArrowRight') {
        setActivePhotoIndex((prev) => (prev === vehicle.images.length - 1 ? 0 : prev + 1));
      } else if (e.key === 'Escape') {
        setIsLightboxOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen, vehicle.images.length]);

  const triggerHaptic = () => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      try {
        navigator.vibrate(8);
      } catch (e) {
        // Safe play
      }
    }
  };
  
  // Finance simulator form states
  const [showSimulator, setShowSimulator] = useState<boolean>(false);
  const [clientName, setClientName] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [clientCPF, setClientCPF] = useState<string>('');
  const [entryValue, setEntryValue] = useState<number>(Math.round(vehicle.price * 0.3)); // 30% default entry
  const [installments, setInstallments] = useState<number>(48);
  const [simulationResult, setSimulationResult] = useState<{
    installmentValue: number;
    interestRate: number;
    totalPaid: number;
  } | null>(null);
  const [simFormSubmitted, setSimFormSubmitted] = useState<boolean>(false);

  // General Lead Contact form state
  const [leadName, setLeadName] = useState<string>('');
  const [leadPhone, setLeadPhone] = useState<string>('');
  const [leadMsg, setLeadMsg] = useState<string>(`Olá Premium Motors, estou interessado no ${vehicle.brand} ${vehicle.model} ${vehicle.version || ''}. Gostaria de agendar um atendimento.`);
  const [leadSubmitted, setLeadSubmitted] = useState<boolean>(false);

  // Set top viewport on mount or vehicle ID select shift
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActivePhotoIndex(vehicle.mainImageIndex || 0);
    // Recalculate simulation result for the new vehicle if simulator is open
    setSimFormSubmitted(false);
    setSimulationResult(null);
    setLeadSubmitted(false);
  }, [vehicle.id]);

  // Calculate dynamic simulator values
  const handleCalculateQuote = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }
    const principal = vehicle.price - entryValue;
    if (principal <= 0) {
      alert('A entrada não pode ser maior ou igual ao preço total do veículo!');
      return;
    }
    
    // Simple dynamic interest calculation
    const ratePerMonth = 0.0125 + (installments * 0.0001); // ~1.25% to 1.6% depending on scale
    const calcInstallment = (principal * ratePerMonth * Math.pow(1 + ratePerMonth, installments)) / (Math.pow(1 + ratePerMonth, installments) - 1);
    
    setSimulationResult({
      installmentValue: Math.round(calcInstallment),
      interestRate: parseFloat((ratePerMonth * 100).toFixed(2)),
      totalPaid: Math.round(calcInstallment * installments) + Number(entryValue)
    });
  };

  // Submit actual simulated application
  const handleSubmitSimulation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone || !clientCPF) {
      alert('Por favor, preencha todos os campos obrigatórios!');
      return;
    }

    // Handle real setup
    const newApp: FinancingRequest = {
      id: `app-sim-${Date.now()}`,
      vehicleId: vehicle.id,
      vehicleLabel: `${vehicle.brand} ${vehicle.model} - ${vehicle.year}`,
      clientName,
      whatsapp: clientPhone,
      cpf: clientCPF,
      entryValue: Number(entryValue),
      installments,
      status: 'Pendente',
      createdAt: new Date().toISOString()
    };

    onAddFinancing(newApp);

    // Also register as a general Lead automatically so management can act instantly!
    const assocLead: Lead = {
      id: `lead-sim-${Date.now()}`,
      vehicleId: vehicle.id,
      vehicleLabel: `${vehicle.brand} ${vehicle.model} (${vehicle.year})`,
      clientName,
      whatsapp: clientPhone,
      message: `[Simulação Realizada] Entrada: R$ ${Number(entryValue).toLocaleString('pt-BR')} em ${installments} parcelas de aprox. R$ ${simulationResult?.installmentValue.toLocaleString('pt-BR') || ''}. CPF: ${clientCPF}`,
      type: 'Financiamento',
      status: 'Novo',
      createdAt: new Date().toISOString()
    };
    onAddLead(assocLead);

    // Dynamic Tracking Pixel Simulation
    if (company.pixelMetaCode) {
      console.log('FB Pixel Triggered: InitiateCheckout / Lead Simulation');
    }

    setSimFormSubmitted(true);
  };

  // Submit general landing form
  const handleSubmitLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName || !leadPhone) {
      alert('Por favor, informe seu Nome e Telefone WhatsApp!');
      return;
    }

    const newLead: Lead = {
      id: `lead-form-${Date.now()}`,
      vehicleId: vehicle.id,
      vehicleLabel: `${vehicle.brand} ${vehicle.model} (${vehicle.year})`,
      clientName: leadName,
      whatsapp: leadPhone,
      message: leadMsg,
      type: 'Formulário',
      status: 'Novo',
      createdAt: new Date().toISOString()
    };

    onAddLead(newLead);
    setLeadSubmitted(true);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setShareFeedback('Link copiado!');
    setTimeout(() => setShareFeedback(''), 3000);
  };

  const formattedPrice = vehicle.price.toLocaleString('pt-BR', { minimumFractionDigits: 0 });
  const isSold = vehicle.status === 'Vendido';

  return (
    <div className="bg-[#131313] text-[#e5e2e1] min-h-screen py-8 px-4 font-sans relative">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Navigation Breadcrumb Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between text-xs gap-4 border-b border-outline-variant/10 pb-4">
          <button 
            onClick={onBack} 
            className="flex items-center gap-2 text-[#ffe088] hover:text-[#f2ca50] font-black uppercase tracking-wider focus:outline-none transition-colors"
          >
            <ArrowLeft size={16} /> Voltar para o Estoque Geral
          </button>
          
          <div className="flex items-center gap-4 text-on-surface-variant">
            <span>Estoque / {vehicle.brand} / {vehicle.model}</span>
            <div className="flex gap-2">
              <button 
                onClick={handleCopyLink}
                className="py-1 px-3 bg-[#201f1f] hover:bg-[#2d2c2c] hover:text-[#f2ca50] rounded border border-outline-variant/30 flex items-center gap-1.5 transition-all text-xs font-bold"
              >
                <Share2 size={12} /> {shareFeedback || 'Compartilhar Carro'}
              </button>
            </div>
          </div>
        </div>

        {/* Dual Column Layout Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SPLIT: Product view gallery & Thumbnails overlay */}
          <div className="col-span-1 lg:col-span-7 space-y-4">
            
            <motion.div 
              onClick={() => {
                triggerHaptic();
                setIsLightboxOpen(true);
              }}
              whileTap={{ scale: 0.985 }}
              whileHover={{ scale: 1.005 }}
              transition={{ duration: 0.2 }}
              className="relative aspect-video rounded-2xl overflow-hidden bg-[#0a0a0a] border border-outline-variant/30 select-none shadow-2xl cursor-zoom-in group"
            >
              <img 
                src={vehicle.images[activePhotoIndex] || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800'} 
                alt={`${vehicle.brand} ${vehicle.model}`} 
                className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-103 ${isSold ? 'grayscale' : ''}`}
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-300 flex items-center justify-center pointer-events-none">
                <span className="p-3 bg-black/60 backdrop-blur-md border border-primary/20 text-[#ffe088] rounded-xl flex items-center gap-1.5 text-xs font-black uppercase tracking-wider opacity-0 group-hover:opacity-100 hover:scale-105 transition-all scale-95 group-hover:scale-100 duration-300">
                  <Maximize2 size={14} /> Ampliar Foto
                </span>
              </div>

              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  triggerHaptic();
                  onToggleFavorite(vehicle.id);
                }}
                className="absolute top-4 right-4 p-3 rounded-full bg-black/50 backdrop-blur-md text-white hover:text-error transition-all hover:scale-115 animate-fade-in"
                title={isFavorite ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}
              >
                <Heart size={20} className={isFavorite ? 'fill-error text-error' : ''} />
              </button>

              {isSold && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <span className="px-8 py-3 bg-[#e53935] text-white font-black font-display text-xl rounded-lg tracking-widest uppercase">
                    VEÍCULO JÁ VENDIDO
                  </span>
                </div>
              )}
            </motion.div>

            {/* Slider Thumbnail previews with overlay "+X" for extra files */}
            <div className="grid grid-cols-5 gap-2">
              {vehicle.images.slice(0, 5).map((img, idx) => {
                const isActive = activePhotoIndex === idx;
                const remainingCount = vehicle.images.length - 5;
                const isLastItemWithRemaining = idx === 4 && remainingCount > 0;

                return (
                  <motion.button 
                    key={idx}
                    onClick={() => {
                      triggerHaptic();
                      if (isLastItemWithRemaining) {
                        setActivePhotoIndex(idx);
                        setIsLightboxOpen(true);
                      } else {
                        setActivePhotoIndex(idx);
                      }
                    }}
                    whileTap={{ scale: 0.94 }}
                    whileHover={{ scale: 1.03 }}
                    className="relative aspect-[4/3] rounded-lg overflow-hidden border bg-black transition-all cursor-pointer"
                    style={{ borderColor: isActive ? '#f2ca50' : 'rgba(255,255,255,0.1)' }}
                  >
                    <img src={img} alt="Spec angle preview" className="w-full h-full object-cover" />
                    
                    {isLastItemWithRemaining && (
                      <div className="absolute inset-0 bg-black/75 flex flex-col items-center justify-center text-center">
                        <span className="text-[#ffe088] font-extrabold text-sm font-display">+{remainingCount}</span>
                        <span className="text-[8px] text-on-surface-variant font-bold uppercase">FOTOS</span>
                      </div>
                    )}
                  </motion.button>
                );
              })}
            </div>

          </div>

          {/* RIGHT SPLIT: Spec criteria, call to actions, features */}
          <div className="col-span-1 lg:col-span-5 space-y-6">
            
            <div className="space-y-2">
              <span className="text-[#ffe088] uppercase text-xs font-black tracking-widest">{vehicle.brand} Showroom</span>
              <h1 className="text-4xl font-display font-black tracking-tight text-on-surface uppercase">{vehicle.model}</h1>
              <p className="text-sm font-medium text-on-surface-variant">{vehicle.version || 'Premium High-Spec Edition'}</p>
            </div>

            {/* Micro Tags */}
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-3 py-1.5 bg-[#201f1f] rounded-full border border-outline-variant/20 flex items-center gap-1.5 font-bold text-on-surface">
                <Milestone size={12} className="text-[#f2ca50]" /> {vehicle.mileage.toLocaleString('pt-BR')} KM
              </span>
              <span className="px-3 py-1.5 bg-[#201f1f] rounded-full border border-outline-variant/20 flex items-center gap-1.5 font-bold text-on-surface">
                <Calendar size={12} className="text-[#f2ca50]" /> {vehicle.year} / {vehicle.modelYear}
              </span>
              <span className="px-3 py-1.5 bg-[#f2ca50]/10 text-[#f2ca50] rounded-full border border-[#f2ca50]/20 flex items-center gap-1.5 font-black uppercase">
                {vehicle.category}
              </span>
            </div>

            {/* High Impact Price Label block */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-[#1c1b1b] to-[#252424] border border-outline-variant/30 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-wider block">PREÇO ESPECIAL À VISTA</span>
                <span className="text-4xl font-display font-black text-primary">
                  R$ {formattedPrice}
                </span>
              </div>
              <span className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 text-[10px] font-black uppercase rounded tracking-widest">
                Taxas do Mês
              </span>
            </div>

            {/* Call to Actions Action buttons */}
            <div className="flex flex-col gap-3">
              <a 
                href={`https://api.whatsapp.com/send?phone=55${company.whatsapp.replace(/\D/g, '')}&text=Olá! Gostaria de falar com um executivo sobre o veículo ${vehicle.brand} ${vehicle.model} ${vehicle.version || ''} anunciado no site por R$ ${formattedPrice}.`}
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-full bg-[#25D366] hover:bg-[#1ebd53] text-white font-extrabold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-all hover:scale-[1.01]"
              >
                <Phone size={18} /> FALAR NO WHATSAPP COM EXECUTIVO
              </a>

              <button 
                type="button"
                onClick={() => {
                  setShowSimulator(!showSimulator);
                  if(!showSimulator){ 
                    // auto trigger defaults simulation calculation
                    setTimeout(() => handleCalculateQuote(), 100);
                  }
                }}
                className="w-full bg-primary hover:bg-[#d4af37] text-black font-extrabold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-colors uppercase tracking-wider cursor-pointer"
              >
                <Calculator size={18} />
                {showSimulator ? 'Ocultar Simulador' : 'SIMULAR MEU FINANCIAMENTO'}
              </button>
            </div>

            {/* Quick Ficha Técnica Technical Parameter summary details */}
            <div className="p-4 bg-[#1c1b1b] rounded-xl border border-outline-variant/15 space-y-3">
              <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-widest pb-1 border-b border-outline-variant/10">Resumo Técnico do Veículo</h3>
              
              <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs">
                <div className="flex justify-between border-b border-outline-variant/10 pb-1">
                  <span className="text-on-surface-variant">Motorização:</span>
                  <span className="font-bold text-on-surface">{vehicle.engine || '2.0 Turbo'}</span>
                </div>
                <div className="flex justify-between border-b border-outline-variant/10 pb-1">
                  <span className="text-on-surface-variant">Câmbio:</span>
                  <span className="font-bold text-on-surface">{vehicle.transmission}</span>
                </div>
                <div className="flex justify-between border-b border-outline-variant/10 pb-1">
                  <span className="text-on-surface-variant">Combustível:</span>
                  <span className="font-bold text-[#ffe088] uppercase">{vehicle.fuel}</span>
                </div>
                <div className="flex justify-between border-b border-outline-variant/10 pb-1">
                  <span className="text-on-surface-variant">Cor:</span>
                  <span className="font-bold text-on-surface">{vehicle.color || 'Preto'}</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* ----------------- INTERACTIVE LOAN CALCULATOR SIMULATOR ----------------- */}
        {showSimulator && (
          <div className="p-6 md:p-8 bg-[#1a1919] border border-[#ffe088]/20 rounded-2xl shadow-xl space-y-6 relative overflow-hidden transition-all duration-300">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-transparent"></div>
            
            <div className="flex items-center gap-2">
              <Calculator className="text-primary" size={24} />
              <h3 className="text-xl font-black font-display text-on-surface uppercase">Simulador de Parcelas Integrado</h3>
            </div>

            {!simFormSubmitted ? (
              <form onSubmit={handleSubmitSimulation} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
                
                <div className="md:col-span-3 space-y-1.5">
                  <label className="block text-xs font-semibold text-on-surface-variant uppercase">Seu Nome Completo</label>
                  <input 
                    type="text" 
                    value={clientName} 
                    onChange={e => setClientName(e.target.value)}
                    placeholder="Fernando de Almeida"
                    className="w-full bg-[#201f1f] border-b border-outline-variant px-3 py-2 text-sm text-on-surface rounded focus:border-primary focus:outline-none"
                    required
                  />
                </div>

                <div className="md:col-span-3 space-y-1.5">
                  <label className="block text-xs font-semibold text-on-surface-variant uppercase">Seu Whatsapp</label>
                  <input 
                    type="text" 
                    value={clientPhone} 
                    onChange={e => setClientPhone(e.target.value)}
                    placeholder="11988887766"
                    className="w-full bg-[#201f1f] border-b border-outline-variant px-3 py-2 text-sm text-on-surface rounded focus:border-primary focus:outline-none"
                    required
                  />
                </div>

                <div className="md:col-span-2 space-y-1.5">
                  <label className="block text-xs font-semibold text-on-surface-variant uppercase">CPF (Para análise prévia)</label>
                  <input 
                    type="text" 
                    value={clientCPF} 
                    onChange={e => setClientCPF(e.target.value)}
                    placeholder="123.456.789-00"
                    className="w-full bg-[#201f1f] border-b border-outline-variant px-3 py-2 text-sm text-on-surface rounded focus:border-primary focus:outline-none font-mono"
                    required
                  />
                </div>

                <div className="md:col-span-2 space-y-1.5">
                  <label className="block text-xs font-semibold text-on-surface-variant uppercase">Valor da Entrada (R$)</label>
                  <input 
                    type="number" 
                    value={entryValue} 
                    onChange={e => {
                      setEntryValue(Number(e.target.value));
                      // Recalculate
                      setTimeout(() => handleCalculateQuote(), 50);
                    }}
                    className="w-full bg-[#201f1f] border-b border-outline-variant px-3 py-2 text-sm text-primary font-bold rounded focus:border-primary focus:outline-none"
                    required
                  />
                </div>

                <div className="md:col-span-2 space-y-1.5">
                  <label className="block text-xs font-semibold text-on-surface-variant uppercase">Prestações</label>
                  <select 
                    value={installments} 
                    onChange={e => {
                      setInstallments(parseInt(e.target.value, 10));
                      // Recalculate
                      setTimeout(() => handleCalculateQuote(), 50);
                    }}
                    className="w-full bg-[#201f1f] border-b border-outline-variant px-3 py-2 text-sm text-on-surface rounded focus:outline-none"
                  >
                    <option value={12}>12 parcelas</option>
                    <option value={24}>24 parcelas</option>
                    <option value={36}>36 parcelas</option>
                    <option value={48}>48 parcelas</option>
                    <option value={60}>60 parcelas</option>
                  </select>
                </div>

                {/* Simulated quote display row */}
                <div className="md:col-span-8 p-4 bg-[#131212] rounded-xl flex flex-wrap gap-6 items-center justify-between border border-outline-variant/10 text-xs">
                  <div>
                    <span className="text-[#ffe088] font-bold block">VALOR SIMULADO</span>
                    <span className="text-xl font-bold font-display text-white">{installments}x de R$ {simulationResult?.installmentValue.toLocaleString('pt-BR') || 'A calcular...'}</span>
                  </div>
                  <div>
                    <span className="text-on-surface-variant block">Taxa Estimada:</span>
                    <span className="font-semibold">{simulationResult?.interestRate}% a.m.</span>
                  </div>
                  <div>
                    <span className="text-on-surface-variant block">Valor Financiado:</span>
                    <span className="font-semibold">R$ {(vehicle.price - entryValue).toLocaleString('pt-BR')}</span>
                  </div>
                </div>

                <div className="md:col-span-4">
                  <button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-[#d4af37] text-black font-black py-3 px-4 rounded-xl text-xs uppercase tracking-wider"
                  >
                    ENVIAR PROPOSTA DE CRÉDITO
                  </button>
                </div>

              </form>
            ) : (
              <div className="p-4 bg-primary/10 border border-primary/30 rounded-xl space-y-2 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="space-y-1">
                  <h4 className="text-primary font-bold text-lg flex items-center gap-1.5"><CheckCircle size={18} /> Proposta Cadastrada com Sucesso!</h4>
                  <p className="text-xs text-on-surface-variant">Parabéns {clientName}! Um consultor financeiro Premium Motors entrará em contato via WhatsApp nas próximas horas.</p>
                </div>
                <button 
                  onClick={() => {
                    setSimFormSubmitted(false);
                    setClientName('');
                    setClientPhone('');
                    setClientCPF('');
                  }}
                  className="px-4 py-2 bg-primary text-black font-black text-xs rounded uppercase hover:scale-[1.02]"
                >
                  Nova Simulação
                </button>
              </div>
            )}

            <div className="text-[10px] text-on-surface-variant italic leading-relaxed pt-2">
              *A simulação de financiamento acima serve de caráter informativo inicial baseada em score bancário de risco e taxas simuladas médias de mercado. Cadastro sujeito a alteração prévia sem aviso formal.
            </div>
          </div>
        )}

        {/* ----------------- TABBED OPTIONS & DETAILED NARRATION ----------------- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-outline-variant/10">
          
          {/* Detailed narrative (Left column) */}
          <div className="col-span-1 lg:col-span-8 space-y-4">
            <h2 className="text-xl font-bold font-display text-on-surface uppercase tracking-tight">Descrição Completa e Histórico</h2>
            
            <div className="p-6 bg-[#1a1919] border border-outline-variant/10 rounded-2xl text-sm leading-relaxed text-on-surface-variant whitespace-pre-line space-y-4 font-sans max-h-96 overflow-y-auto">
              {vehicle.description}
            </div>
          </div>

          {/* Checklist options listed (Right column with checkboxes) */}
          <div className="col-span-1 lg:col-span-4 space-y-4">
            <h2 className="text-xl font-bold font-display text-on-surface uppercase tracking-tight">Opcionais Destacados ({vehicle.options.length})</h2>
            
            <div className="p-5 bg-[#1a1919] border border-outline-variant/10 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
              {vehicle.options.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2 p-1 text-xs font-semibold text-on-surface">
                  <span className="p-0.5 rounded-full bg-primary/10 text-primary">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>{opt}</span>
                </div>
              ))}
              {vehicle.options.length === 0 && (
                <p className="text-xs text-on-surface-variant italic col-span-2">Nenhum adicional listado separadamente.</p>
              )}
            </div>
          </div>

        </div>

        {/* ----------------- INTEGRATED USER CONTACT LEAD FORM ----------------- */}
        <div className="p-6 md:p-8 bg-[#1c1b1b] rounded-2xl border border-outline-variant/20 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="text-primary text-xs uppercase font-extrabold tracking-widest block mb-1">Gostou deste carro?</span>
            <h3 className="text-2xl font-bold font-display text-on-surface uppercase tracking-tight">Proposta Direta ao Consultor</h3>
            <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
              Deixe seu contato ao lado e receba alternativas promocionais, simulação física de crédito personalizada e avaliação facilitada do seu carro de menor valor usado.
            </p>

            <div className="mt-4 space-y-2 text-xs text-on-surface-variant">
              <p className="flex items-center gap-2"><Clock size={14} className="text-primary" /> {company.workingHours}</p>
              <p className="flex items-center gap-2"><Phone size={14} className="text-primary" /> Atendimento Fixo: {company.phone}</p>
            </div>
          </div>

          <div>
            {!leadSubmitted ? (
              <form onSubmit={handleSubmitLead} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Primeiro Nome</label>
                    <input 
                      type="text" 
                      value={leadName}
                      onChange={e => setLeadName(e.target.value)}
                      placeholder="Ex: Fernando"
                      className="w-full bg-[#131212] border-b border-outline text-xs text-on-surface p-2 rounded focus:outline-none focus:border-primary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">WhatsApp DDD</label>
                    <input 
                      type="text" 
                      value={leadPhone}
                      onChange={e => setLeadPhone(e.target.value)}
                      placeholder="Ex: 11988887766"
                      className="w-full bg-[#131212] border-b border-outline text-xs text-on-surface p-2 rounded focus:outline-none focus:border-primary"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Escreva sua Dúvida ou Mensagem</label>
                  <textarea 
                    value={leadMsg}
                    onChange={e => setLeadMsg(e.target.value)}
                    className="w-full bg-[#131212] border-b border-outline text-xs text-on-surface p-2.5 rounded focus:outline-none focus:border-primary h-20 resize-none"
                    required
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-[#d4af37] text-[#1e1503] font-bold text-xs py-3 px-4 rounded-xl transition-all cursor-pointer uppercase tracking-wider"
                >
                  ENVIAR PROPOSTA IMEDIATA
                </button>
              </form>
            ) : (
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl space-y-2 text-center text-xs">
                <CheckCircle className="text-primary mx-auto" size={32} />
                <h4 className="text-on-surface font-bold text-sm">PROPOSTA DE CONTATO REGISTRADA</h4>
                <p className="text-on-surface-variant">Sua mensagem foi entregue em modo prioritário! Aguarde retorno pelo telefone informado.</p>
              </div>
            )}
          </div>
        </div>

        {/* ----------------- RELATED VEHICLES IN STOCK SECTION ----------------- */}
        <div className="space-y-6 pt-4">
          <h3 className="text-2xl font-black font-display text-on-surface uppercase tracking-tight border-l-4 border-primary pl-4">
            VEÍCULOS RELACIONADOS EM ESTOQUE
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {relatedVehicles.slice(0, 3).map(rv => (
              <div 
                key={rv.id} 
                onClick={() => onSelectVehicle(rv.id)}
                className="bg-[#1c1b1b] border border-outline-variant/15 hover:border-primary/45 rounded-2xl overflow-hidden group flex flex-col justify-between transition-all shadow hover:shadow-primary/5 cursor-pointer"
              >
                <div className="relative aspect-video overflow-hidden bg-black shrink-0">
                  <img 
                    src={rv.images[rv.mainImageIndex || 0] || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400'} 
                    alt={rv.model} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                  />
                  <div className="absolute top-2 left-2 flex gap-1">
                    <span className="bg-[#1a1a1a]/95 text-[#ffe088] font-black text-[9px] px-2 py-0.5 rounded uppercase tracking-wider">
                      {rv.brand}
                    </span>
                  </div>
                </div>

                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <h4 className="font-display font-bold text-base text-on-surface group-hover:text-primary transition-colors truncate">{rv.model}</h4>
                    <p className="text-xs text-on-surface-variant truncate">{rv.version}</p>
                  </div>

                  <div className="flex justify-between items-center text-xs text-on-surface-variant">
                    <span>{rv.year} / {rv.modelYear}</span>
                    <span className="font-semibold">{rv.mileage.toLocaleString('pt-BR')} km</span>
                  </div>

                  <div className="pt-2 border-t border-outline-variant/10 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] text-on-surface-variant block uppercase font-bold">À VISTA</span>
                      <span className="text-lg font-bold text-[#f2ca50] font-mono">
                        R$ {rv.price.toLocaleString('pt-BR')}
                      </span>
                    </div>

                    <span className="text-[10px] font-black text-primary hover:underline uppercase flex items-center gap-1">
                      VER DETALHES <ExternalLink size={10} />
                    </span>
                  </div>
                </div>

              </div>
            ))}
            {relatedVehicles.length === 0 && (
              <p className="col-span-full text-center text-sm text-on-surface-variant py-8 bg-[#1c1b1b] rounded-xl font-medium">Nenhum outro veículo relacionado encontrado nesta categoria.</p>
            )}
          </div>
        </div>

        {/* Lightbox full-screen zoom and preview container */}
        <AnimatePresence>
          {isLightboxOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/95 backdrop-blur-md z-[100] flex flex-col justify-between p-4 md:p-8 select-none"
              onClick={() => setIsLightboxOpen(false)}
            >
              {/* Header section with brand, model, and count */}
              <div className="flex items-center justify-between w-full max-w-7xl mx-auto z-10 text-xs md:text-sm pt-2" onClick={e => e.stopPropagation()}>
                <div className="flex flex-col">
                  <span className="text-primary font-bold uppercase tracking-wider">{vehicle.brand}</span>
                  <span className="text-on-surface-variant font-medium text-base">{vehicle.model}</span>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="px-3.5 py-1.5 bg-white/5 border border-white/10 rounded-full font-mono text-xs text-on-surface-variant font-bold">
                    {activePhotoIndex + 1} / {vehicle.images.length}
                  </div>
                  
                  <button 
                    onClick={() => setIsLightboxOpen(false)}
                    className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-[#e5e2e1] hover:text-white transition-all hover:scale-105 cursor-pointer flex items-center justify-center border border-white/10"
                    title="Fechar (Esc)"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Central container focusing on image and arrows */}
              <div 
                className="relative flex-1 flex items-center justify-center max-w-7xl mx-auto w-full my-4" 
                onClick={e => e.stopPropagation()}
              >
                {/* Floating Left arrow */}
                <button 
                  onClick={handlePrevPhoto}
                  className="absolute left-2 md:left-4 z-10 p-4 rounded-full bg-black/60 hover:bg-black/90 text-on-surface-variant hover:text-primary transition-all border border-white/10 hover:border-primary/40 group hover:scale-105 shadow-2xl cursor-pointer"
                  title="Anterior (Seta Esquerda)"
                >
                  <ChevronLeft size={24} className="group-hover:-translate-x-0.5 transition-transform" />
                </button>

                {/* Main zoomed image inside motion wrapper */}
                <motion.div 
                  key={activePhotoIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="h-full max-h-[75vh] w-full flex items-center justify-center"
                >
                  <img 
                    src={vehicle.images[activePhotoIndex]} 
                    alt={`Zoom preview ${activePhotoIndex + 1}`} 
                    className="max-h-full max-w-full object-contain rounded-lg shadow-2xl border border-white/5 select-none pointer-events-none" 
                  />
                </motion.div>

                {/* Floating Right arrow */}
                <button 
                  onClick={handleNextPhoto}
                  className="absolute right-2 md:right-4 z-10 p-4 rounded-full bg-black/60 hover:bg-black/90 text-on-surface-variant hover:text-primary transition-all border border-white/10 hover:border-primary/40 group hover:scale-105 shadow-2xl cursor-pointer"
                  title="Próxima (Seta Direita)"
                >
                  <ChevronRight size={24} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

              {/* Bottom horizontal slider strip within Lightbox */}
              <div 
                className="w-full max-w-5xl mx-auto overflow-x-auto overflow-y-hidden text-center py-2 flex items-center justify-center gap-2 px-4 scrollbar-thin scrollbar-thumb-white/10" 
                onClick={e => e.stopPropagation()}
              >
                {vehicle.images.map((img, idx) => {
                  const isActive = activePhotoIndex === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        triggerHaptic();
                        setActivePhotoIndex(idx);
                      }}
                      className="relative w-16 h-12 md:w-20 md:h-15 rounded-md overflow-hidden bg-black shrink-0 border transition-all cursor-pointer"
                      style={{ borderColor: isActive ? '#f2ca50' : 'rgba(255,255,255,0.1)' }}
                    >
                      <img src={img} alt={`Thumb preview ${idx}`} className={`w-full h-full object-cover transition-opacity duration-200 ${isActive ? 'opacity-100' : 'opacity-40 hover:opacity-85'}`} />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
