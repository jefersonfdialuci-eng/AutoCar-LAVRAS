/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, ArrowLeft, Check, Phone, ArrowUpRight, Scale } from 'lucide-react';
import { Vehicle } from '../types';

interface ComparatorProps {
  selectedVehicles: Vehicle[];
  onRemove: (id: string) => void;
  onClear: () => void;
  onClose: () => void;
  onSelectVehicle: (id: string) => void;
  companyWhatsApp: string;
}

export default function Comparator({
  selectedVehicles,
  onRemove,
  onClear,
  onClose,
  onSelectVehicle,
  companyWhatsApp
}: ComparatorProps) {
  
  // Spec features matrix keys to render rows
  const specFields = [
    { label: 'Preço à Vista', key: 'price', render: (v: Vehicle) => <span className="text-lg font-bold text-primary font-mono">R$ {v.price.toLocaleString('pt-BR')}</span> },
    { label: 'Marca / Modelo', key: 'model', render: (v: Vehicle) => <span className="font-bold uppercase text-on-surface">{v.brand} {v.model}</span> },
    { label: 'Ano Modelo', key: 'year', render: (v: Vehicle) => <span>{v.year} / {v.modelYear}</span> },
    { label: 'Quilometragem (km)', key: 'mileage', render: (v: Vehicle) => <span className="font-mono">{v.mileage.toLocaleString('pt-BR')} km</span> },
    { label: 'Motorização', key: 'engine', render: (v: Vehicle) => <span>{v.engine || 'Não especificado'}</span> },
    { label: 'Câmbio / Transmissão', key: 'transmission', render: (v: Vehicle) => <span>{v.transmission}</span> },
    { label: 'Combustível', key: 'fuel', render: (v: Vehicle) => <span className="uppercase text-[#ffe088] font-bold text-xs bg-[#2e2e2e] px-2 py-0.5 rounded">{v.fuel}</span> },
    { label: 'Carroceria / Categoria', key: 'category', render: (v: Vehicle) => <span>{v.category}</span> },
    { label: 'Cor Externa', key: 'color', render: (v: Vehicle) => <span>{v.color}</span> },
  ];

  const commonOptions = [
    'Ar-condicionado',
    'Teto solar',
    'Bancos de couro',
    'Som premium',
    'Câmera de ré',
    'Sensor de estacionamento',
    'Chave presencial',
    'Apple CarPlay'
  ];

  return (
    <div className="bg-[#131212] min-h-screen text-[#e5e2e1] py-8 px-4 font-sans relative">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Navigation Row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-outline-variant/10 pb-4 gap-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={onClose} 
              className="p-2 bg-[#201f1f] hover:bg-[#2d2c2c] rounded-full text-primary transition-colors focus:outline-none"
              title="Voltar"
            >
              <ArrowLeft size={18} />
            </button>
            <div>
              <h1 className="text-2xl font-black font-display text-on-surface uppercase tracking-tight flex items-center gap-2">
                <Scale className="text-primary" size={24} /> COMPARADOR DE VEÍCULOS
              </h1>
              <p className="text-xs text-on-surface-variant">Compare especificações técnicas detalhadas lado a lado para tomar a melhor decisão.</p>
            </div>
          </div>

          <div className="flex gap-2">
            {selectedVehicles.length > 0 && (
              <button 
                onClick={onClear} 
                className="text-xs font-bold text-error uppercase tracking-wider hover:underline px-3 py-2 bg-[#251515] rounded border border-error/20 cursor-pointer"
              >
                Limpar Grade
              </button>
            )}
            <button 
              onClick={onClose} 
              className="text-xs font-bold text-on-surface uppercase tracking-wide px-4 py-2 bg-[#1c1b1b] rounded border border-outline-variant/20 hover:bg-[#201f1f] cursor-pointer"
            >
              Voltar para o Catálogo
            </button>
          </div>
        </div>

        {/* Selected Inventory Comparatives Block */}
        {selectedVehicles.length === 0 ? (
          <div className="py-24 text-center space-y-4 max-w-md mx-auto bg-[#1c1b1b] rounded-2xl border border-outline-variant/20 p-6">
            <span className="p-4 bg-primary/10 text-primary rounded-full inline-block mb-2">
              <Scale size={32} />
            </span>
            <h3 className="font-display font-bold text-lg text-on-surface uppercase">Sua Grade de Comparação está Vazia</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Explore a coleção de veículos da vitrine pública e clique em <strong>"Comparar Lado a Lado"</strong> na ficha técnica de múltiplos automóveis para ativá-la.
            </p>
            <button 
              onClick={onClose} 
              className="bg-primary hover:bg-[#d4af37] text-black font-extrabold text-xs tracking-wider py-2.5 px-6 rounded-lg uppercase inline-block mt-2 cursor-pointer"
            >
              VER VEÍCULOS DISPONÍVEIS
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            
            {/* Grid display side-by-side layout */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-1 md:gap-4 overflow-x-auto">
              
              {/* Row title names column */}
              <div className="hidden md:block md:col-span-3 bg-[#171616] p-4 rounded-xl border border-outline-variant/15 font-semibold text-xs text-on-surface-variant flex flex-col justify-between pt-56 divide-y divide-outline-variant/10">
                <div className="pb-3 text-[#ffe088] uppercase tracking-wider font-extrabold">Especificações Técnicas</div>
                {specFields.map((field) => (
                  <div key={field.key} className="py-4 flex items-center h-14 uppercase font-bold tracking-widest text-[10px]">
                    {field.label}
                  </div>
                ))}
                <div className="pt-3 uppercase text-[10px] tracking-widest font-extrabold text-[#ffe088]">Equipamentos & Conforto</div>
                {commonOptions.map((opt) => (
                  <div key={opt} className="py-3.5 flex items-center h-12">
                    {opt}
                  </div>
                ))}
              </div>

              {/* Dynamic cars columns */}
              <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {selectedVehicles.map((car) => (
                  <div key={car.id} className="bg-[#1c1b1b] border border-outline-variant/20 rounded-2xl overflow-hidden relative flex flex-col justify-between hover:border-primary/30 transition-all">
                    
                    {/* Clear single element button */}
                    <button 
                      onClick={() => onRemove(car.id)}
                      className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-black/60 hover:bg-error transition-colors text-white text-xs"
                      title="Excluir da comparação"
                    >
                      <X size={14} />
                    </button>

                    {/* Picture info */}
                    <div className="relative aspect-video overflow-hidden bg-black cursor-pointer" onClick={() => onSelectVehicle(car.id)}>
                      <img src={car.images[car.mainImageIndex || 0]} alt="Comparison photo" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent"></div>
                      <div className="absolute bottom-3 left-3">
                        <span className="text-[10px] text-white/50 block font-bold uppercase">{car.brand}</span>
                        <h3 className="font-display font-black text-white text-base leading-tight uppercase truncate">{car.model}</h3>
                      </div>
                    </div>

                    {/* Spec Comparative blocks */}
                    <div className="p-4 space-y-0.5 divide-y divide-outline-variant/10 text-xs text-on-surface-variant flex-1 flex flex-col justify-between">
                      
                      {specFields.map((field) => (
                        <div key={field.key} className="py-3 flex justify-between md:justify-center items-center h-14 md:text-center">
                          {/* Label exclusively for mobile layout */}
                          <span className="md:hidden font-bold text-on-surface-variant/70 uppercase tracking-widest text-[9px]">{field.label}:</span>
                          <div className="text-on-surface text-center font-medium md:w-full">
                            {field.render(car)}
                          </div>
                        </div>
                      ))}

                      {/* Optional Checklist icons check */}
                      {commonOptions.map((opt) => {
                        const hasThisOpt = car.options.includes(opt);
                        return (
                          <div key={opt} className="py-2.5 flex justify-between md:justify-center items-center h-12 bg-transparent text-center">
                            <span className="md:hidden font-bold text-on-surface-variant/70 uppercase text-[9px]">{opt}:</span>
                            <div className="md:w-full flex justify-center">
                              {hasThisOpt ? (
                                <span className="p-1 rounded-full bg-[#1b5e20]/25 text-[#a5d6a7] flex items-center justify-center">
                                  <Check size={14} strokeWidth={3} />
                                </span>
                              ) : (
                                <span className="text-on-surface-variant/20 italic font-bold">Não possui</span>
                              )}
                            </div>
                          </div>
                        );
                      })}

                    </div>

                    {/* Bottom individual CTA triggers */}
                    <div className="p-3 bg-[#131212] border-t border-outline-variant/15 space-y-1.5 shrink-0">
                      <button 
                        onClick={() => onSelectVehicle(car.id)}
                        className="w-full text-center text-xs font-bold py-2 hover:bg-[#201f1f] text-on-surface border border-outline-variant/30 rounded uppercase flex items-center justify-center gap-1 cursor-pointer"
                      >
                        Ver Detalhes do Carro <ArrowUpRight size={14} />
                      </button>
                      
                      <a 
                        href={`https://api.whatsapp.com/send?phone=55${companyWhatsApp.replace(/\D/g, '')}&text=Olá! Estou comparando carros no site e gostaria de saber as condições exclusivas de compra para o veículo ${car.brand} ${car.model}.`}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="w-full text-center text-xs font-bold py-2 bg-[#25D366] text-white hover:bg-[#1f9f4a] rounded uppercase flex items-center justify-center gap-1"
                      >
                        <Phone size={12} /> Negociar via Chat
                      </a>
                    </div>

                  </div>
                ))}

                {/* If selectedVehicles length < 3, render an "Add" placeholder card */}
                {selectedVehicles.length < 3 && (
                  <div className="border border-dashed border-outline-variant/30 bg-[#151414] rounded-2xl flex flex-col items-center justify-center py-24 px-4 text-center gap-2">
                    <span className="p-4 rounded-full bg-[#2a2a2d]/30 text-on-surface-variant">
                      <Scale size={24} />
                    </span>
                    <h4 className="text-sm font-bold text-on-surface uppercase">Espaço Disponível ({3 - selectedVehicles.length})</h4>
                    <p className="text-[11px] text-on-surface-variant leading-relaxed p-2">Adicione outro automóvel do estoque para completar o comparativo lado a lado.</p>
                    <button 
                      onClick={onClose} 
                      className="text-[10px] font-extrabold text-primary uppercase border border-primary/20 bg-primary/5 hover:bg-primary/10 tracking-widest px-3 py-1.5 rounded cursor-pointer"
                    >
                      + Selecionar Carro
                    </button>
                  </div>
                )}

              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
