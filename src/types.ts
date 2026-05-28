/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  version: string;
  year: number;
  modelYear: number;
  price: number;
  engine: string;
  fuel: 'Flex' | 'Gasolina' | 'Diesel' | 'Etanol' | 'Elétrico' | 'Híbrido' | 'GNV' | 'Completo';
  transmission: 'Manual' | 'Automático' | 'CVT' | 'Automatizado';
  category: 'Hatch' | 'Sedan' | 'SUV' | 'Picape' | 'Utilitário' | 'Esportivo' | 'Van' | 'Moto';
  mileage: number;
  color: string;
  plate?: string;
  description: string;
  options: string[]; // Options array (e.g. ['Ar-condicionado', 'Teto solar', ...])
  images: string[];  // Image URLs
  mainImageIndex: number;
  isFeatured: boolean;
  status: 'Disponível' | 'Vendido' | 'Rascunho';
  views: number;
  createdAt: string;
}

export interface Lead {
  id: string;
  vehicleId?: string;
  vehicleLabel?: string;
  clientName: string;
  whatsapp: string;
  email?: string;
  message: string;
  type: 'WhatsApp' | 'Formulário' | 'Financiamento';
  status: 'Novo' | 'Em Atendimento' | 'Arquivado';
  createdAt: string;
}

export interface FinancingRequest {
  id: string;
  vehicleId: string;
  vehicleLabel: string;
  clientName: string;
  whatsapp: string;
  cpf: string;
  entryValue: number;
  installments: number;
  status: 'Pendente' | 'Aprovado' | 'Recusado';
  createdAt: string;
}

export interface CompanySettings {
  name: string;
  logo: string;
  coverImage: string;
  description: string;
  whatsapp: string;
  phone: string;
  email: string;
  address: string;
  googleMapsLink: string;
  workingHours: string;
  facebook?: string;
  instagram?: string;
  youtube?: string;
  
  // Custom Visual Themes (Client Colors)
  primaryColor?: string;
  secondaryColor?: string;
  backgroundColor?: string;
  headerColor?: string;
  textColor?: string;
  
  // SEO & Marketing Controls
  seoTitle: string;
  seoDescription: string;
  pixelMetaCode: string;
  googleAnalyticsId: string;
  googleTagManagerCode?: string;
  
  // Analytics State
  totalVisits: number;
}

export interface HomeBanner {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  active: boolean;
}

export interface Brand {
  name: string;
  logo?: string; // base64 or url logo
  visible: boolean; // customizable visibility
}

