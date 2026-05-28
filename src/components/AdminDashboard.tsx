/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  BarChart3, 
  Car, 
  Users, 
  DollarSign, 
  Eye, 
  EyeOff, 
  Edit, 
  Trash2, 
  Plus, 
  X, 
  Check, 
  ShieldAlert, 
  Settings, 
  LogOut, 
  MapPin, 
  Mail, 
  Phone, 
  FileText, 
  TrendingUp, 
  Clock, 
  Save, 
  CheckCircle,
  FolderTree,
  Activity,
  Share2,
  SlidersHorizontal,
  KeyRound,
  Instagram,
  ArrowLeft,
  ArrowRight,
  Facebook,
  Youtube,
  Tag,
  Image as ImageIcon
} from 'lucide-react';
import { Vehicle, Lead, FinancingRequest, CompanySettings, HomeBanner, Brand } from '../types';
import { VEHICLE_OPTIONS_LIST, BRANDS_LIST, FUEL_TYPES, TRANSMISSION_TYPES, CATEGORIES_LIST } from '../mockData';
import { DeviceImageUploader } from './DeviceImageUploader';

interface AdminDashboardProps {
  vehicles: Vehicle[];
  onUpdateVehicles: (v: Vehicle[]) => void;
  leads: Lead[];
  onUpdateLeads: (l: Lead[]) => void;
  financingApps: FinancingRequest[];
  onUpdateFinancingApps: (f: FinancingRequest[]) => void;
  company: CompanySettings;
  onUpdateCompany: (c: CompanySettings) => void;
  onClose: () => void;
  brands: Brand[];
  onUpdateBrands: (b: Brand[]) => void;
}

export default function AdminDashboard({
  vehicles,
  onUpdateVehicles,
  leads,
  onUpdateLeads,
  financingApps,
  onUpdateFinancingApps,
  company,
  onUpdateCompany,
  onClose,
  brands,
  onUpdateBrands
}: AdminDashboardProps) {
  // Authentication
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('pm_admin_auth') === 'true';
  });
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Navigation
  const [activeTab, setActiveTab] = useState<'dashboard' | 'inventory' | 'leads' | 'financing' | 'brands' | 'settings'>('dashboard');

  // Brand Management States
  const [isAddingBrand, setIsAddingBrand] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);
  const [bName, setBName] = useState('');
  const [bLogo, setBLogo] = useState('');
  const [bVisible, setBVisible] = useState(true);
  const [brandError, setBrandError] = useState('');

  // Inventory forms states
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newImageInput, setNewImageInput] = useState('');
  
  // New/Edit Vehicle draft state
  const [vForm, setVForm] = useState<Partial<Vehicle>>({
    brand: 'Porsche',
    model: '',
    version: '',
    year: 2024,
    modelYear: 2024,
    price: 0,
    engine: '',
    fuel: 'Gasolina',
    transmission: 'Automático',
    category: 'Esportivo',
    mileage: 0,
    color: '',
    plate: '',
    description: '',
    options: [],
    images: [],
    mainImageIndex: 0,
    isFeatured: false,
    status: 'Disponível'
  });

  // Success Notification
  const [successMsg, setSuccessMsg] = useState('');

  const triggerNotification = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => {
      setSuccessMsg('');
    }, 4000);
  };

  // Auth Handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const storedUser = localStorage.getItem('pm_admin_username') || 'admin';
    const storedPass = localStorage.getItem('pm_admin_password') || 'admin';
    if (username.trim() === storedUser && password === storedPass) {
      setIsAuthenticated(true);
      localStorage.setItem('pm_admin_auth', 'true');
      setAuthError('');
    } else {
      setAuthError('Usuário ou senha incorretos.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('pm_admin_auth');
  };

  // Delete vehicle
  const handleDeleteVehicle = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este veículo permanentemente do catálogo?')) {
      const filtered = vehicles.filter(v => v.id !== id);
      onUpdateVehicles(filtered);
      triggerNotification('Veículo removido com sucesso!');
    }
  };

  // Toggle vehicle status between Disponível and Vendido
  const handleToggleSold = (id: string) => {
    const updated = vehicles.map(v => {
      if (v.id === id) {
        const nextStatus = v.status === 'Disponível' ? 'Vendido' : 'Disponível';
        return { ...v, status: nextStatus };
      }
      return v;
    });
    onUpdateVehicles(updated as Vehicle[]);
    triggerNotification('Status de venda atualizado.');
  };

  const toggleFeatured = (id: string) => {
    const updated = vehicles.map(v => {
      if (v.id === id) {
        return { ...v, isFeatured: !v.isFeatured };
      }
      return v;
    });
    onUpdateVehicles(updated as Vehicle[]);
    triggerNotification('Destaque atualizado.');
  };

  // Open Edit Form
  const startEdit = (v: Vehicle) => {
    setEditingVehicle(v);
    setVForm({ ...v });
    setIsAddingNew(false);
    setActiveTab('inventory');
  };

  // Open New Form
  const startAdd = () => {
    setEditingVehicle(null);
    setVForm({
      brand: 'Porsche',
      model: '',
      version: '',
      year: 2024,
      modelYear: 2024,
      price: 0,
      engine: '',
      fuel: 'Gasolina',
      transmission: 'Automático',
      category: 'Esportivo',
      mileage: 0,
      color: '',
      plate: '',
      description: '',
      options: [],
      images: [
        'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800'
      ],
      mainImageIndex: 0,
      isFeatured: false,
      status: 'Disponível'
    });
    setIsAddingNew(true);
    setActiveTab('inventory');
  };

  // Cancel edit or add
  const cancelForm = () => {
    setIsAddingNew(false);
    setEditingVehicle(null);
  };

  // Form Field change
  const handleFieldChange = (field: keyof Vehicle, value: any) => {
    setVForm(prev => ({ ...prev, [field]: value }));
  };

  // Toggle Option selection
  const handleToggleOption = (opt: string) => {
    const currentList = vForm.options || [];
    if (currentList.includes(opt)) {
      setVForm(prev => ({ ...prev, options: currentList.filter(o => o !== opt) }));
    } else {
      setVForm(prev => ({ ...prev, options: [...currentList, opt] }));
    }
  };

  // Image helpers
  const handleAddImage = () => {
    if (newImageInput.trim()) {
      const currentImages = vForm.images || [];
      setVForm(prev => ({ ...prev, images: [...currentImages, newImageInput.trim()] }));
      setNewImageInput('');
    }
  };

  const handleRemoveImage = (idxIdx: number) => {
    const currentImages = vForm.images || [];
    const updated = currentImages.filter((_, i) => i !== idxIdx);
    setVForm(prev => ({ 
      ...prev, 
      images: updated,
      mainImageIndex: Math.min(prev.mainImageIndex || 0, Math.max(0, updated.length - 1))
    }));
  };

  const handleMoveImage = (fromIdx: number, toIdx: number) => {
    const currentImages = vForm.images || [];
    if (toIdx < 0 || toIdx >= currentImages.length) return;
    
    const updated = [...currentImages];
    const targetImg = updated[fromIdx];
    updated.splice(fromIdx, 1);
    updated.splice(toIdx, 0, targetImg);

    // Adjust mainImageIndex cleanly
    const mainImgUrl = currentImages[vForm.mainImageIndex || 0];
    const foundIdx = updated.indexOf(mainImgUrl);
    const nextMain = foundIdx !== -1 ? foundIdx : 0;

    setVForm(prev => ({ 
      ...prev, 
      images: updated,
      mainImageIndex: Math.max(0, Math.min(nextMain, updated.length - 1))
    }));
  };

  // Brand Management Handlers
  const handleSaveBrand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bName.trim()) {
      setBrandError('O nome do fabricante é obrigatório.');
      return;
    }
    setBrandError('');

    const targetName = bName.trim();
    
    if (editingBrand) {
      // Editing brand
      // Check for name collision with other brands
      const otherBrands = brands.filter(br => br.name.toLowerCase() !== editingBrand.name.toLowerCase());
      if (otherBrands.some(br => br.name.toLowerCase() === targetName.toLowerCase())) {
        setBrandError('Já existe outra marca cadastrada com este nome.');
        return;
      }

      // Update brand list
      const updatedBrands = brands.map(br => {
        if (br.name.toLowerCase() === editingBrand.name.toLowerCase()) {
          return {
            name: targetName,
            logo: bLogo,
            visible: bVisible
          };
        }
        return br;
      });

      // If the brand name changed, rename all vehicles with this brand!
      if (editingBrand.name.toLowerCase() !== targetName.toLowerCase()) {
        const updatedVehicles = vehicles.map(v => {
          if (v.brand.toLowerCase() === editingBrand.name.toLowerCase()) {
            return { ...v, brand: targetName };
          }
          return v;
        });
        onUpdateVehicles(updatedVehicles);
      }

      onUpdateBrands(updatedBrands);
      triggerNotification(`Fabricante "${targetName}" atualizado com sucesso!`);
      cancelBrandForm();
    } else {
      // Adding brand
      if (brands.some(br => br.name.toLowerCase() === targetName.toLowerCase())) {
        setBrandError('Esta marca/fabricante já está cadastrada.');
        return;
      }

      const newBrandObj: Brand = {
        name: targetName,
        logo: bLogo,
        visible: bVisible
      };

      onUpdateBrands([...brands, newBrandObj]);
      triggerNotification(`Fabricante "${targetName}" adicionado com sucesso!`);
      cancelBrandForm();
    }
  };

  const cancelBrandForm = () => {
    setIsAddingBrand(false);
    setEditingBrand(null);
    setBName('');
    setBLogo('');
    setBVisible(true);
    setBrandError('');
  };

  const handleEditBrand = (br: Brand) => {
    setEditingBrand(br);
    setBName(br.name);
    setBLogo(br.logo || '');
    setBVisible(br.visible !== false);
    setIsAddingBrand(true);
  };

  const handleDeleteBrand = (br: Brand) => {
    const vehicleCount = vehicles.filter(v => v.brand.toLowerCase() === br.name.toLowerCase()).length;
    let message = `Deseja realmente excluir permanentemente a marca "${br.name}"?`;
    if (vehicleCount > 0) {
      message = `Existem ${vehicleCount} veículos no catálogo associados a esta marca. Se você excluir esta marca, os veículos ainda existirão no painel, mas o filtro de busca no site principal poderá ficar incompleto. Deseja prosseguir com a exclusão de "${br.name}"?`;
    }
    
    if (confirm(message)) {
      const updated = brands.filter(b => b.name.toLowerCase() !== br.name.toLowerCase());
      onUpdateBrands(updated);
      triggerNotification(`Marca "${br.name}" excluída com sucesso!`);
    }
  };

  const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('A imagem do logo deve ter no máximo 2MB.');
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) {
          setBLogo(ev.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Save Vehicle
  const handleSaveVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vForm.model || !vForm.brand || !vForm.price) {
      alert('Por favor, preencha Marca, Modelo e Preço!');
      return;
    }

    if (isAddingNew) {
      // Add Brand new
      const nextId = `${vForm.brand?.toLowerCase()}-${vForm.model?.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`;
      const newV: Vehicle = {
        ...(vForm as Vehicle),
        id: nextId,
        views: 0,
        createdAt: new Date().toISOString()
      };
      onUpdateVehicles([newV, ...vehicles]);
      triggerNotification('Veículo cadastrado com sucesso!');
    } else if (editingVehicle) {
      // Edit existing
      const updated = vehicles.map(v => {
        if (v.id === editingVehicle.id) {
          return { ...(vForm as Vehicle) };
        }
        return v;
      });
      onUpdateVehicles(updated);
      triggerNotification('Alterações salvas com sucesso!');
    }

    setIsAddingNew(false);
    setEditingVehicle(null);
  };

  // Leads Status updates
  const handleUpdateLeadStatus = (id: string, status: Lead['status']) => {
    const updated = leads.map(l => {
      if (l.id === id) {
        return { ...l, status };
      }
      return l;
    });
    onUpdateLeads(updated);
    triggerNotification('Status do Lead atualizado.');
  };

  const handleDeleteLead = (id: string) => {
    if (confirm('Deseja excluir este lead permanentemente?')) {
      onUpdateLeads(leads.filter(l => l.id !== id));
      triggerNotification('Lead removido.');
    }
  };

  // Financing Requests State Changes
  const handleUpdateFinancingStatus = (id: string, status: FinancingRequest['status']) => {
    const updated = financingApps.map(f => {
      if (f.id === id) {
        return { ...f, status };
      }
      return f;
    });
    onUpdateFinancingApps(updated);
    triggerNotification('Status de Financiamento atualizado.');
  };

  // Save Company settings
  const [compName, setCompName] = useState(company.name);
  const [compDesc, setCompDesc] = useState(company.description);
  const [compLogo, setCompLogo] = useState(company.logo);
  const [compCover, setCompCover] = useState(company.coverImage);
  const [compWhatsApp, setCompWhatsApp] = useState(company.whatsapp);
  const [compPhone, setCompPhone] = useState(company.phone);
  const [compEmail, setCompEmail] = useState(company.email);
  const [compAddr, setCompAddr] = useState(company.address);
  const [compMaps, setCompMaps] = useState(company.googleMapsLink);
  const [compHours, setCompHours] = useState(company.workingHours);
  const [compFacebook, setCompFacebook] = useState(company.facebook || '');
  const [compInstagram, setCompInstagram] = useState(company.instagram || '');
  const [compYoutube, setCompYoutube] = useState(company.youtube || '');
  // Colors State
  const [compPrimaryColor, setCompPrimaryColor] = useState(company.primaryColor || '#D4AF37');
  const [compSecondaryColor, setCompSecondaryColor] = useState(company.secondaryColor || '#121214');
  const [compBackgroundColor, setCompBackgroundColor] = useState(company.backgroundColor || '#050505');
  const [compHeaderColor, setCompHeaderColor] = useState(company.headerColor || '#1c1b1b');
  const [compTextColor, setCompTextColor] = useState(company.textColor || '#e5e2e1');
  // SEO fields
  const [compSeoTitle, setCompSeoTitle] = useState(company.seoTitle);
  const [compSeoDesc, setCompSeoDesc] = useState(company.seoDescription);
  const [compPixel, setCompPixel] = useState(company.pixelMetaCode);
  const [compGA, setCompGA] = useState(company.googleAnalyticsId);
  const [compGTM, setCompGTM] = useState(company.googleTagManagerCode || '');

  // Admin credentials state (loaded from local storage)
  const [adminUsernameSetting, setAdminUsernameSetting] = useState(() => {
    return localStorage.getItem('pm_admin_username') || 'admin';
  });
  const [adminPasswordSetting, setAdminPasswordSetting] = useState(() => {
    return localStorage.getItem('pm_admin_password') || 'admin';
  });

  const handleSaveCompany = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Persist admin credentials in local storage
    localStorage.setItem('pm_admin_username', adminUsernameSetting.trim());
    localStorage.setItem('pm_admin_password', adminPasswordSetting);

    const updatedComp: CompanySettings = {
      ...company,
      name: compName,
      description: compDesc,
      logo: compLogo,
      coverImage: compCover,
      whatsapp: compWhatsApp,
      phone: compPhone,
      email: compEmail,
      address: compAddr,
      googleMapsLink: compMaps,
      workingHours: compHours,
      facebook: compFacebook,
      instagram: compInstagram,
      youtube: compYoutube,
      primaryColor: compPrimaryColor,
      secondaryColor: compSecondaryColor,
      backgroundColor: compBackgroundColor,
      headerColor: compHeaderColor,
      textColor: compTextColor,
      seoTitle: compSeoTitle,
      seoDescription: compSeoDesc,
      pixelMetaCode: compPixel,
      googleAnalyticsId: compGA,
      googleTagManagerCode: compGTM
    };
    onUpdateCompany(updatedComp);
    triggerNotification('Informações da empresa salvas com sucesso!');
  };

  // Pre-sets for administrative visual uploads
  const imagePresets = [
    { label: 'Porsche Headlight Close-up', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCfeu225iXBFkb9ESVtoWyEaQCaedto7i4ToSSd1GCH-rdw1zNyrEi-ZgZAmaoGDH56FLIs-A2L7_cV4M2_4IC8humVPIzKmnimNH47jPFbwjiuUXP3rP97yobh1N9G3kfpynHHNP50ifKkFHa24r__r40RcZNmbNrjR923DX0EGG-AefP-pCy2ZHsjGInlHNZnWzoamJZRrjoJ6h5z3fUJK8O5ELnZ6_amPhCHVu8eqZ1uutVC_vSbCr2Pxge7QBcfPYD3AfUruQg' },
    { label: 'Sunset Dealership', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDAsOlgNYNipzYEcotkB3MOwQEJWe4z0r6sovdcCtfxrBw-r3hO7hMn6G-JPop-8PqW1BTp_V9DHqYpIrSiLXPS_avWQ4Pha4-RqhAS6j9vaBP00eo9VDcYKZeoiOpTx9owVkPp_WZ3yhUl7WOXcq8Lh_WqpeF2SeW2_kuhbGFVO-mMkTXOkSC7ymtow7Giwag35V1JPfKrJ75sUPr4ZGcaNWxZdTa3LxMP_VUmLdL9QrpVB8l8uQE6jMKVjUPksaCBas4jln749XY' },
    { label: 'Active Cabin HUD', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXx_JyxOCBZTOr2jHNrs-NDmJaCDRf7bZwfubdmjJpFvzHt569KKxY_SnxXIHtAHvMLpt9cg1lBl3-rNJlXvAAo0N-PqgAUNfSztE0SR7q8InbzABdSZ6Dx6XLyQ9IMuToymcGpF8cNf32qq9Wl9CU-SZFOF-Ug9duOdMsSm6Tq0gF2U5oPZI6lfxLmC_-18K4_LddCDTDAA-hWC7LpZCmyPZ_sf1AX_GAIPUpNqP_7QnMC7k6Eggv12sBxmchVXugko18V-LW30w' },
    { label: 'Silver Porsche Profile', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWjS3oc2ZE6Oz-ttR4s7P4MK45_-KDhCtfA4_tYUGrvxc02XCVq9ktF2u2wjxqwRssaoLm53uQ7d3nqVw6GWTGHqIBU-XUQdg7qcEPMLFh-uRQOIpRV-_qJjMbXXulAaRmCQaYNgCWLG52Qvl-G_QpfYzI76ZvCXvkwqYLADctRIKELpdcxmIKCcBnRQtrvSwf-eF3uM0LYiFPSFaaUos5CtpF25yfLbJ8Jb6OaVn7YOuW6GgoOLsuxYNA1ABAf2KaQfKyUuMyblQ' }
  ];

  /* ---------------------- RENDER AUTH SCREEN ---------------------- */
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0d0d0d] font-sans flex items-center justify-center p-4">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f2ca50_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="w-full max-w-md relative z-10 p-6 glass-card rounded-2xl border border-outline-variant/30 text-center">
          <div className="flex flex-col items-center mb-6">
            <span className="p-4 rounded-full bg-primary/10 text-primary mb-3">
              <ShieldAlert size={40} />
            </span>
            <h2 className="text-2xl font-bold font-display text-on-surface tracking-tight uppercase">Dashboard Privado</h2>
            <p className="text-sm text-on-surface-variant mt-1 mb-2">Painel de Administração | PREMIUM MOTORS</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">Nome de Usuário</label>
              <input 
                type="text" 
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Ex: admin"
                className="w-full bg-[#1c1b1b] border-b-2 border-outline-variant text-on-surface px-3 py-2.5 rounded focus:border-primary focus:outline-none transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">Senha Secreta</label>
              <input 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#1c1b1b] border-b-2 border-outline-variant text-on-surface px-3 py-2.5 rounded focus:border-primary focus:outline-none transition-colors"
                required
              />
            </div>

            {authError && (
              <p className="text-sm text-error font-medium">{authError}</p>
            )}

            <button 
              type="submit" 
              className="w-full bg-primary hover:bg-gold-600 text-[#241a00] font-bold py-3 px-4 rounded-lg tracking-wide shadow-lg shadow-primary/15 transition-all active:scale-[0.98] cursor-pointer mt-2"
            >
              ENTRAR COM SEGURANÇA
            </button>
          </form>

          <p className="text-xs text-on-surface-variant/50 mt-6 pt-4 border-t border-outline-variant/20">
            Acesso reservado aos gerentes e operadores autorizados.
          </p>
          
          <button 
            type="button" 
            onClick={onClose}
            className="text-primary text-sm font-semibold hover:underline mt-4 cursor-pointer"
          >
            ← Voltar para a Loja Pública
          </button>
        </div>
      </div>
    );
  }

  /* ---------------------- RENDER CONSOLE INTERFACE ---------------------- */
  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] font-sans flex flex-col md:flex-row">
      
      {/* Toast Notification */}
      {successMsg && (
        <div className="fixed top-24 right-6 z-50 bg-[#252525] border-l-4 border-primary shadow-2xl p-4 rounded-lg flex items-center gap-3 animate-bounce">
          <span className="text-primary"><CheckCircle size={24} /></span>
          <div>
            <p className="text-sm font-bold text-on-surface">{successMsg}</p>
            <p className="text-xs text-on-surface-variant">Console do Admin sincronizado.</p>
          </div>
        </div>
      )}

      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 bg-[#1c1b1b] border-b md:border-b-0 md:border-r border-outline-variant/30 flex flex-col shrink-0">
        <div className="p-6 border-b border-outline-variant/20 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-full bg-primary text-[#3c2f00] font-bold">PM</span>
            <div>
              <h2 className="font-display font-black text-on-surface text-lg leading-tight uppercase leading-none">Console Premium</h2>
              <span className="text-[10px] tracking-widest text-[#f2ca50] font-semibold uppercase">ADMINISTRADOR</span>
            </div>
          </div>
        </div>

        {/* Sidebar Nav */}
        <nav className="p-4 flex-1 space-y-1">
          <button 
            onClick={() => { setActiveTab('dashboard'); cancelForm(); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm transition-all focus:outline-none outline-none ${
              activeTab === 'dashboard' ? 'bg-primary text-[#3c2f00] font-bold' : 'text-on-surface-variant hover:bg-[#2a2a2a] hover:text-on-surface'
            }`}
          >
            <Activity size={18} />
            Estatísticas & Visão Geral
          </button>

          <button 
            onClick={() => { setActiveTab('inventory'); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm transition-all focus:outline-none outline-none ${
              activeTab === 'inventory' ? 'bg-primary text-[#3c2f00] font-bold' : 'text-on-surface-variant hover:bg-[#2a2a2a] hover:text-on-surface'
            }`}
          >
            <Car size={18} />
            Gerenciar Estoque ({vehicles.length})
          </button>

          <button 
            onClick={() => { setActiveTab('leads'); cancelForm(); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm transition-all focus:outline-none outline-none relative ${
              activeTab === 'leads' ? 'bg-primary text-[#3c2f00] font-bold' : 'text-on-surface-variant hover:bg-[#2a2a2a] hover:text-on-surface'
            }`}
          >
            <Users size={18} />
            Controle de Leads
            {leads.filter(l => l.status === 'Novo').length > 0 && (
              <span className="absolute right-3 bg-error text-white font-bold text-[10px] px-2 py-0.5 rounded-full">
                {leads.filter(l => l.status === 'Novo').length}
              </span>
            )}
          </button>

          <button 
            onClick={() => { setActiveTab('financing'); cancelForm(); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm transition-all focus:outline-none outline-none relative ${
              activeTab === 'financing' ? 'bg-primary text-[#3c2f00] font-bold' : 'text-on-surface-variant hover:bg-[#2a2a2a] hover:text-on-surface'
            }`}
          >
            <DollarSign size={18} />
            Financiamento Apps
            {financingApps.filter(fa => fa.status === 'Pendente').length > 0 && (
              <span className="absolute right-3 bg-[#e3aa00] text-black font-bold text-[10px] px-2 py-0.5 rounded-full">
                {financingApps.filter(fa => fa.status === 'Pendente').length}
              </span>
            )}
          </button>

          <button 
            onClick={() => { setActiveTab('brands'); cancelForm(); cancelBrandForm(); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm transition-all focus:outline-none outline-none ${
              activeTab === 'brands' ? 'bg-primary text-[#3c2f00] font-bold' : 'text-on-surface-variant hover:bg-[#2a2a2a] hover:text-on-surface'
            }`}
          >
            <Tag size={18} />
            Gerenciar Marcas ({brands.length})
          </button>

          <button 
            onClick={() => { setActiveTab('settings'); cancelForm(); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm transition-all focus:outline-none outline-none ${
              activeTab === 'settings' ? 'bg-primary text-[#3c2f00] font-bold' : 'text-on-surface-variant hover:bg-[#2a2a2a] hover:text-on-surface'
            }`}
          >
            <Settings size={18} />
            Atendimento & SEO
          </button>
        </nav>

        {/* Quick Back to shop button */}
        <div className="p-4 border-t border-outline-variant/10 space-y-2 mt-auto">
          <button 
            onClick={onClose}
            className="w-full bg-[#201f1f] hover:bg-[#2d2a2a] border border-outline/20 text-[#f2ca50] text-xs font-semibold py-2 px-3 rounded-md transition-all block text-center"
          >
            Ir para a Vitrine Pública
          </button>

          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 text-xs text-error/80 hover:text-error py-2 transition-all block text-center"
          >
            <LogOut size={14} />
            Encerrar Sessão
          </button>
        </div>
      </aside>

      {/* Admin Content Area */}
      <main className="flex-1 p-6 overflow-y-auto max-w-7xl mx-auto w-full">
        
        {/* Top Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center pb-6 border-b border-outline-variant/10 mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-on-surface uppercase tracking-tight">
              {activeTab === 'dashboard' && 'Visão Geral do Negócio'}
              {activeTab === 'inventory' && (isAddingNew ? 'Cadastrar Veículo' : editingVehicle ? 'Editar Veículo S' : 'Gerenciar Automóveis')}
              {activeTab === 'brands' && (editingBrand ? 'Editar Fabricante' : 'Gerenciar Fabricantes & Logos')}
              {activeTab === 'leads' && 'Interações & Leads de Clientes'}
              {activeTab === 'financing' && 'Simulações de Financiamento'}
              {activeTab === 'settings' && 'Cadastro da Empresa & SEO'}
            </h1>
            <p className="text-on-surface-variant text-sm">
              {activeTab === 'dashboard' && 'Análise de conversão, engajamento e atividade.'}
              {activeTab === 'inventory' && 'Criação, edição e controle de visibilidade da vitrine.'}
              {activeTab === 'brands' && 'Controle avançado de logos, emblemas, visibilidade e nomes de marcas.'}
              {activeTab === 'leads' && 'Fale diretamente via WhatsApp com leads interessados.'}
              {activeTab === 'financing' && 'Acompanhe as simulações enviadas pela ficha do carro.'}
              {activeTab === 'settings' && 'Defina mídias, telefones com DDD, pixel do Facebook e Google Analytics.'}
            </p>
          </div>

          <div className="flex gap-3">
            {activeTab === 'inventory' && !isAddingNew && !editingVehicle && (
              <button 
                onClick={startAdd}
                className="bg-primary hover:bg-gold-600 text-[#241a00] font-bold py-2.5 px-4 rounded-lg flex items-center gap-2 text-sm shadow-md transition-transform active:scale-95 cursor-pointer"
              >
                <Plus size={16} /> Cadastrar Novo Carro
              </button>
            )}

            {activeTab === 'brands' && !isAddingBrand && (
              <button 
                onClick={() => { cancelBrandForm(); setIsAddingBrand(true); }}
                className="bg-primary hover:bg-gold-600 text-[#241a00] font-bold py-2.5 px-4 rounded-lg flex items-center gap-2 text-sm shadow-md transition-transform active:scale-95 cursor-pointer"
              >
                <Plus size={16} /> Adicionar Fabricante
              </button>
            )}
            
            <button 
              onClick={onClose} 
              className="px-4 py-2.5 bg-[#201f1f] text-on-surface hover:bg-[#2d2c2c] rounded-lg text-sm border border-outline-variant/30 font-medium cursor-pointer"
            >
              Sair do Painel
            </button>
          </div>
        </header>

        {/* Tab contents */}

        {/* 1. DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            
            {/* Bento Statistics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="glass-card p-5 rounded-xl flex flex-col gap-2 relative overflow-hidden group">
                <span className="p-3 bg-primary/10 text-primary rounded-lg self-start">
                  <TrendingUp size={20} />
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">Visitas Totais</span>
                <h3 className="text-3xl font-display font-extrabold text-on-surface">{company.totalVisits.toLocaleString('pt-BR')}</h3>
                <div className="text-xs text-primary font-semibold flex items-center gap-1">
                  <span>+12.5%</span> Em relação ao mês passado
                </div>
              </div>

              <div className="glass-card p-5 rounded-xl flex flex-col gap-2 relative overflow-hidden group">
                <span className="p-3 bg-primary/10 text-primary rounded-lg self-start">
                  <Car size={20} />
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">Veículos de Estoque</span>
                <h3 className="text-3xl font-display font-extrabold text-on-surface">{vehicles.length}</h3>
                <div className="text-xs text-[#a5d6a7] font-semibold">
                  {vehicles.filter(v => v.status === 'Disponível').length} Disponíveis • {vehicles.filter(v => v.status === 'Vendido').length} Vendidos
                </div>
              </div>

              <div className="glass-card p-5 rounded-xl flex flex-col gap-2 relative overflow-hidden group">
                <span className="p-3 bg-primary/10 text-primary rounded-lg self-start">
                  <Users size={20} />
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">Leads Recebidos</span>
                <h3 className="text-3xl font-display font-extrabold text-on-surface">{leads.length}</h3>
                <div className="text-xs text-primary font-semibold">
                  {leads.filter(l => l.status === 'Novo').length} leads aguardando resposta
                </div>
              </div>

              <div className="glass-card p-5 rounded-xl flex flex-col gap-2 relative overflow-hidden group">
                <span className="p-3 bg-primary/10 text-primary rounded-lg self-start">
                  <DollarSign size={20} />
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">Fichas de Crédito</span>
                <h3 className="text-3xl font-display font-extrabold text-on-surface">{financingApps.length}</h3>
                <div className="text-xs text-[#e9c349] font-semibold">
                  {financingApps.filter(f => f.status === 'Pendente').length} fichas pendentes de análise
                </div>
              </div>

            </div>

            {/* QUICK STOCK MANAGEMENT PLATFORM INSTRUCTIONS & SHORTCUTS */}
            <div className="bg-[#1c1b1b] p-6 rounded-xl border border-outline-variant/35 space-y-6" id="quick-stock-manager">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-outline-variant/15 pb-4">
                <div>
                  <h4 className="text-lg font-bold font-display text-on-surface uppercase tracking-wider flex items-center gap-2">
                    <span className="p-1.5 bg-primary/10 rounded text-primary"><Car size={18} /></span>
                    Gerenciamento & Controle de Estoque
                  </h4>
                  <p className="text-xs text-on-surface-variant mt-1">Crie anúncios profissionais de veículos importados, edite valores e gerencie a visibilidade do seu showroom.</p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <button 
                    type="button"
                    onClick={startAdd}
                    className="bg-primary hover:bg-[#d4af37] text-black font-bold text-xs uppercase px-4 py-2.5 rounded-lg flex items-center gap-1.5 shadow transition-all cursor-pointer active:scale-95"
                  >
                    <Plus size={14} /> Cadastrar Novo Veículo (PC/Celular)
                  </button>
                  <button 
                    type="button"
                    onClick={() => { cancelForm(); setActiveTab('inventory'); }}
                    className="bg-[#242426] hover:bg-[#2b2b2e] text-on-side hover:text-white font-bold text-xs uppercase px-4 py-2.5 rounded-lg flex items-center gap-1.5 border border-outline-variant/30 transition-all cursor-pointer"
                  >
                    Ver Estoque Completo / Editar & Excluir
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="bg-[#131315] p-4 rounded-lg space-y-2 border-l-2 border-primary/40">
                  <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-[11px]">
                    <span className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-[10px]">1</span>
                    Cadastrar Veículos
                  </div>
                  <p className="text-on-surface-variant leading-relaxed text-[11px]">
                    Insira a marca, modelo, versão, ano, quilometragem, cor e opcionais. Você pode <strong>colar URLs de imagem</strong> ou <strong>fazer o upload do seu computador/celular</strong> de forma direta e simples.
                  </p>
                </div>

                <div className="bg-[#131315] p-4 rounded-lg space-y-2 border-l-2 border-[#a5d6a7]">
                  <div className="flex items-center gap-2 text-[#a5d6a7] font-bold uppercase tracking-wider text-[11px]">
                    <span className="w-5 h-5 rounded-full bg-[#a5d6a7]/10 flex items-center justify-center text-[10px]">2</span>
                    Editar Cadastro & Preço
                  </div>
                  <p className="text-on-surface-variant leading-relaxed text-[11px]">
                    Acesse a aba <strong>"Gerenciar Estoque"</strong> na barra lateral, e selecione o ícone de <strong className="text-[#a5d6a7]">Lápis (✏️)</strong> em qualquer linha. Altere valores, fotos e marque o status como <em>"Disponível"</em> ou <em>"Vendido"</em>.
                  </p>
                </div>

                <div className="bg-[#131315] p-4 rounded-lg space-y-2 border-l-2 border-red-400">
                  <div className="flex items-center gap-2 text-red-400 font-bold uppercase tracking-wider text-[11px]">
                    <span className="w-5 h-5 rounded-full bg-red-400/10 flex items-center justify-center text-[10px]">3</span>
                    Exclusão & Visibilidade
                  </div>
                  <p className="text-on-surface-variant leading-relaxed text-[11px]">
                    Deseja desativar temporariamente? Altere a chavinha de visualização. Para <strong>deletar de forma permanente</strong> do sistema, basta tocar na <strong className="text-red-400">Lixeira (🗑️)</strong> vermelha de forma imediata.
                  </p>
                </div>
              </div>
            </div>

            {/* Engagement Analytics Charts Simulation */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              <div className="lg:col-span-2 glass-card p-6 rounded-xl space-y-4">
                <div className="flex justify-between items-end">
                  <div>
                    <h4 className="text-lg font-bold font-display text-on-surface uppercase tracking-tight">Gráfico de Tráfego do Site</h4>
                    <p className="text-xs text-on-surface-variant">Padrões de acesso e visualizações de carros nos últimos 30 dias</p>
                  </div>
                  <div className="flex gap-2 text-[10px] font-bold">
                    <span className="px-2 py-1 bg-primary text-black rounded uppercase">DIÁRIO</span>
                    <span className="px-2 py-1 bg-[#252528] text-on-surface-variant rounded uppercase">MENSAL</span>
                  </div>
                </div>

                {/* Simulated nice bars chart */}
                <div className="h-64 flex items-end justify-between gap-2 pt-6 relative border-b border-outline-variant/20">
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none"></div>
                  
                  {/* Bars */}
                  {[45, 68, 52, 92, 60, 75, 100, 85, 41, 64, 110, 88].map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                      <div className="w-full bg-primary/20 hover:bg-primary rounded-t-md transition-all duration-300 relative" style={{ height: `${h}%` }}>
                        <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-black text-[#ffe088] text-[9px] px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                          {Math.round(h * 410)}
                        </span>
                      </div>
                      <span className="text-[9px] text-on-surface-variant mt-1 uppercase">M{i+1}</span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between text-[11px] text-on-surface-variant font-bold uppercase tracking-wider pt-2">
                  <span>Semana 1</span>
                  <span>Semana 2</span>
                  <span>Semana 3</span>
                  <span>Semana 4</span>
                </div>
              </div>

              {/* Recent Active Leads */}
              <div className="glass-card p-6 rounded-xl flex flex-col space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-lg font-bold font-display text-on-surface uppercase tracking-tight">Últimos Leads</h4>
                  <button onClick={() => setActiveTab('leads')} className="text-xs text-primary font-bold hover:underline uppercase">Ver Todos</button>
                </div>

                <div className="space-y-3 flex-1 overflow-y-auto max-h-72">
                  {leads.slice(0, 5).map(l => (
                    <div key={l.id} className="p-3 bg-[#1c1b1b]/50 border border-outline-variant/15 hover:border-primary/30 rounded-lg flex gap-3 transition-colors">
                      <div className="w-10 h-10 rounded bg-[#2a2a2a] flex items-center justify-center font-bold text-primary shrink-0 uppercase text-xs">
                        {l.clientName.split(' ').map(n=>n[0]).slice(0, 2).join('')}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold truncate text-on-surface">{l.clientName}</p>
                        <p className="text-[#ffe088] text-xs truncate font-semibold">{l.vehicleLabel || 'Contato Geral'}</p>
                        <p className="text-[11px] text-on-surface-variant truncate italic">"{l.message}"</p>
                      </div>
                      <span className="text-[9px] text-on-surface-variant shrink-0">
                        2h atrás
                      </span>
                    </div>
                  ))}
                  {leads.length === 0 && (
                    <p className="text-sm text-on-surface-variant py-8 text-center italic">Nenhum lead recebido ainda.</p>
                  )}
                </div>
              </div>

            </div>

            {/* Quick Management of Destaques */}
            <div className="glass-card p-6 rounded-xl space-y-4">
              <h4 className="text-lg font-bold font-display text-on-surface uppercase tracking-tight">Gerenciamento Rápido de Destaques</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {vehicles.filter(v => v.isFeatured).map(v => (
                  <div key={v.id} className="p-3 bg-[#1c1b1b] border border-outline-variant/20 rounded-lg flex flex-col justify-between hover:border-primary/30 transition-all">
                    <div className="flex items-center gap-3">
                      <img 
                        src={v.images[v.mainImageIndex || 0]} 
                        alt={v.model} 
                        className="w-16 h-12 object-cover rounded bg-[#0d0d0d]"
                      />
                      <div className="min-w-0">
                        <h5 className="text-sm font-bold truncate text-on-surface">{v.brand} {v.model}</h5>
                        <p className="text-xs text-[#f2ca50] font-semibold">R$ {v.price.toLocaleString('pt-BR')}</p>
                      </div>
                    </div>
                    <div className="flex justify-between items-center mt-3 pt-2 border-t border-outline-variant/15 text-xs">
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                        v.status === 'Disponível' ? 'bg-[#2a4d32] text-[#81c784]' : 'bg-[#4d2a2a] text-[#f48fb1]'
                      }`}>
                        {v.status}
                      </span>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => startEdit(v)}
                          title="Editar" 
                          className="p-1 hover:text-primary transition-colors cursor-pointer"
                        >
                          <Edit size={14} />
                        </button>
                        <button 
                          onClick={() => handleToggleSold(v.id)}
                          title={v.status === 'Disponível' ? 'Marcar como Vendido' : 'Marcar como Disponível'}
                          className="p-1 hover:text-[#90caf9] transition-colors cursor-pointer"
                        >
                          {v.status === 'Disponível' ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* 2. INVENTORY (GERENCIAR / CADASTRAR VEÍCULO) */}
        {activeTab === 'inventory' && (
          <div>
            {/* If in edit code form or addition code form */}
            {(isAddingNew || editingVehicle) ? (
              <form onSubmit={handleSaveVehicle} className="space-y-6 max-w-4xl">
                
                {/* Visual Header Block */}
                <div className="bg-[#1c1b1b] p-4 rounded-xl flex items-center justify-between border-l-4 border-primary">
                  <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                    <CheckCircle size={18} />
                    <span>Modo de Edição Ativo. Formulário validado com regras SEO individuais.</span>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      type="button" 
                      onClick={cancelForm} 
                      className="text-xs font-bold text-on-surface-variant hover:text-on-surface uppercase tracking-wider px-3 py-1.5 rounded"
                    >
                      Cancelar
                    </button>
                    <button 
                      type="submit" 
                      className="bg-primary hover:bg-gold-600 text-[#1a1500] font-bold text-xs uppercase tracking-wider px-4 py-1.5 rounded-lg shadow"
                    >
                      Salvar Veículo
                    </button>
                  </div>
                </div>

                {/* Status Switch */}
                <div className="bg-[#1c1b1b] p-5 rounded-xl border border-outline-variant/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h4 className="text-sm font-bold font-display text-on-surface uppercase tracking-wider">Status de Visibilidade & Destaque</h4>
                    <p className="text-xs text-on-surface-variant">Insira na aba "Destaques" na Home Page do portal ou marque um veículo como vendido para alterar as tags.</p>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={vForm.isFeatured || false} 
                        onChange={e => handleFieldChange('isFeatured', e.target.checked)}
                        className="w-4 h-4 text-primary bg-[#131313] border-outline rounded focus:ring-0 focus:ring-offset-0"
                      />
                      <span className="text-xs font-bold text-[#f2ca50] uppercase tracking-wider">VEÍCULO EM DESTAQUE</span>
                    </label>

                    <div className="flex items-center gap-2">
                      <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Status Comercial:</label>
                      <select 
                        value={vForm.status || 'Disponível'} 
                        onChange={e => handleFieldChange('status', e.target.value)}
                        className="bg-[#2a2a2a] text-on-surface text-xs font-semibold px-2.5 py-1.5 rounded border border-outline-variant"
                      >
                        <option value="Disponível">Disponível</option>
                        <option value="Vendido">Vendido</option>
                        <option value="Rascunho">Rascunho (Oculto)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Media Section: Photo gallery urls */}
                <div className="bg-[#1c1b1b] p-6 rounded-xl border border-outline-variant/20 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-primary"><Activity size={18} /></span>
                    <h3 className="text-base font-bold font-display text-on-surface uppercase tracking-wider">Galeria de Imagens do Veículo</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Colar URL de Imagem</label>
                        <div className="flex gap-2">
                          <input 
                            type="text" 
                            value={newImageInput} 
                            onChange={e => setNewImageInput(e.target.value)}
                            placeholder="https://exemplo.com/porsche.jpg"
                            className="flex-1 bg-[#131313] border-b border-outline text-on-surface text-xs px-3 py-2 rounded focus:border-primary focus:outline-none"
                          />
                          <button 
                            type="button" 
                            onClick={handleAddImage}
                            className="bg-[#2a2a2a] hover:bg-[#353534] text-primary px-3 py-2 rounded font-bold text-xs cursor-pointer"
                          >
                            Adicionar
                          </button>
                        </div>
                      </div>

                      <div className="p-1">
                        <span className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                          Ou Enviar do Celular ou Computador (Até 25 fotos de uma vez):
                        </span>
                        <DeviceImageUploader 
                          id="vehicle-image-upload"
                          label="Escolher MÚLTIPLAS imagens de uma vez"
                          multiple={true}
                          onUploadSuccess={(base64) => {
                            const current = vForm.images || [];
                            if (current.length >= 25) {
                              alert('Limite máximo de 25 fotos atingido!');
                              return;
                            }
                            setVForm(prev => ({ ...prev, images: [...current, base64].slice(0, 25) }));
                          }}
                          onUploadMultiple={(base64List) => {
                            const current = vForm.images || [];
                            if (current.length >= 25) {
                              alert('Limite máximo de 25 fotos atingido!');
                              return;
                            }
                            const updated = [...current, ...base64List].slice(0, 25);
                            setVForm(prev => ({ 
                              ...prev, 
                              images: updated,
                              mainImageIndex: prev.mainImageIndex !== undefined ? Math.min(prev.mainImageIndex, updated.length - 1) : 0
                            }));
                          }}
                          helperText="Selecione ou arraste várias fotos ao mesmo tempo. Máximo de 25 fotos por carro."
                        />
                      </div>
                      
                      <p className="text-[10px] text-on-surface-variant italic leading-relaxed">
                        Envie imagens de alta qualidade. Você pode carregar até 25 fotos por veículo. Selecione a principal (Foto de Destaque) no grid ao lado clicando em "Capa ⭐".
                      </p>

                      <div className="pt-2">
                        <span className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1.5">Preset de Fotos Premium:</span>
                        <div className="flex flex-col gap-1.5 row-span-1">
                          {imagePresets.map((preset, idx) => (
                            <button 
                              key={idx}
                              type="button"
                              onClick={() => {
                                const current = vForm.images || [];
                                if (current.length >= 25) {
                                  alert('Limite máximo de 25 fotos atingido!');
                                  return;
                                }
                                if (!current.includes(preset.url)) {
                                  setVForm(prev => ({ ...prev, images: [...current, preset.url].slice(0, 25) }));
                                }
                              }}
                              className="w-full text-left bg-[#131313] hover:bg-primary/5 hover:text-primary transition-all text-[11px] p-2 rounded truncate border border-outline-variant/20 block cursor-pointer"
                            >
                              + {preset.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest">
                          Fotos do Veículo ({vForm.images?.length || 0}/25)
                        </label>
                        {vForm.images && vForm.images.length > 0 && (
                          <span className="text-[10px] text-primary font-bold uppercase">
                            Toque em "Capa ⭐" para definir a Foto de Destaque
                          </span>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-80 overflow-y-auto p-2 bg-[#131313] rounded border border-outline-variant/10">
                        {(vForm.images || []).map((imgUrl, i) => {
                          const isMain = vForm.mainImageIndex === i;
                          return (
                            <div key={i} className={`aspect-video rounded-lg overflow-hidden relative group border transition-all ${isMain ? 'border-primary shadow-[0_0_12px_rgba(212,175,55,0.25)]' : 'border-outline-variant/20'}`}>
                              <img src={imgUrl} alt="Thumbnail preview" className="w-full h-full object-cover" />
                              <div className="absolute inset-x-0 bottom-0 bg-black/80 p-1 flex items-center justify-between gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                                <button 
                                  type="button" 
                                  onClick={() => handleFieldChange('mainImageIndex', i)}
                                  className={`flex-1 py-1 rounded text-[9px] font-black uppercase tracking-wider text-center ${isMain ? 'bg-primary text-[#3c2f00]' : 'bg-[#2a2a2a] text-white hover:bg-primary hover:text-black transition-colors'}`}
                                >
                                  {isMain ? '★ CAPA' : 'Def. Capa'}
                                </button>
                                <button 
                                  type="button" 
                                  onClick={() => handleRemoveImage(i)}
                                  className="px-2 py-1 rounded bg-red-600/90 hover:bg-red-700 text-white text-[9px] font-bold cursor-pointer"
                                  title="Remover foto"
                                >
                                  Excluir
                                </button>
                              </div>
                              {isMain && (
                                <span className="absolute top-1 left-1 bg-primary text-[#3c2f00] text-[8px] font-black tracking-widest px-1.5 py-0.5 rounded shadow-md uppercase">
                                  Destaque ⭐
                                </span>
                              )}
                              <div className="absolute top-1 right-1 bg-black/80 backdrop-blur-sm px-1.5 py-0.5 rounded flex items-center gap-1.5 border border-white/10 shadow-lg z-10">
                                <button
                                  type="button"
                                  onClick={() => handleMoveImage(i, i - 1)}
                                  disabled={i === 0}
                                  className="text-white hover:text-primary disabled:opacity-25 disabled:pointer-events-none transition-colors duration-150 p-0.5 cursor-pointer flex items-center justify-center"
                                  title="Mover foto para trás"
                                >
                                  <ArrowLeft size={10} strokeWidth={3} />
                                </button>
                                <span className="text-[9px] text-on-surface font-mono font-bold select-none">
                                  #{i + 1}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleMoveImage(i, i + 1)}
                                  disabled={i === (vForm.images || []).length - 1}
                                  className="text-white hover:text-primary disabled:opacity-25 disabled:pointer-events-none transition-colors duration-150 p-0.5 cursor-pointer flex items-center justify-center"
                                  title="Mover foto para frente"
                                >
                                  <ArrowRight size={10} strokeWidth={3} />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                        {(vForm.images || []).length === 0 && (
                          <p className="col-span-full text-center text-xs text-on-surface-variant py-10 font-medium">
                            Nenhuma foto salva para este carro. Clique no botão de upload ao lado para adicionar várias fotos de uma só vez!
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                </div>

                {/* General Information Data Row */}
                <div className="bg-[#1c1b1b] p-6 rounded-xl border border-outline-variant/20 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-primary"><FileText size={18} /></span>
                    <h3 className="text-base font-bold font-display text-on-surface uppercase tracking-wider">Informações Técnicas & Gerais</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    
                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Marca do Veículo</label>
                      <select 
                        value={vForm.brand || (brands[0]?.name || 'Porsche')} 
                        onChange={e => handleFieldChange('brand', e.target.value)}
                        className="w-full bg-[#131313] text-on-surface text-sm px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                      >
                        {brands.map(b => (
                          <option key={b.name} value={b.name}>{b.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Modelo do Carro</label>
                      <input 
                        type="text" 
                        value={vForm.model || ''}
                        onChange={e => handleFieldChange('model', e.target.value)}
                        placeholder="Ex: 911 Carrera S"
                        className="w-full bg-[#131313] text-on-surface text-sm px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Versão / Especificação</label>
                      <input 
                        type="text" 
                        value={vForm.version || ''}
                        onChange={e => handleFieldChange('version', e.target.value)}
                        placeholder="Ex: 3.0 Bi-Turbo PDK Coupé"
                        className="w-full bg-[#131313] text-on-surface text-sm px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Ano Fabricação</label>
                      <input 
                        type="number" 
                        value={vForm.year || 2024}
                        onChange={e => handleFieldChange('year', parseInt(e.target.value, 10))}
                        className="w-full bg-[#131313] text-on-surface text-sm px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Ano Modelo</label>
                      <input 
                        type="number" 
                        value={vForm.modelYear || 2024}
                        onChange={e => handleFieldChange('modelYear', parseInt(e.target.value, 10))}
                        className="w-full bg-[#131313] text-on-surface text-sm px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Preço À Vista (R$)</label>
                      <input 
                        type="number" 
                        value={vForm.price || 0}
                        onChange={e => handleFieldChange('price', parseFloat(e.target.value))}
                        className="w-full bg-[#131313] text-primary font-bold text-sm px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Motorização</label>
                      <input 
                        type="text" 
                        value={vForm.engine || ''}
                        onChange={e => handleFieldChange('engine', e.target.value)}
                        placeholder="Ex: 3.0 Boxer 6 cil. 450cv"
                        className="w-full bg-[#131313] text-on-surface text-sm px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Quilometragem (KM)</label>
                      <input 
                        type="number" 
                        value={vForm.mileage || 0}
                        onChange={e => handleFieldChange('mileage', parseInt(e.target.value, 10))}
                        className="w-full bg-[#131313] text-on-surface text-sm px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Cor Externo</label>
                      <input 
                        type="text" 
                        value={vForm.color || ''}
                        onChange={e => handleFieldChange('color', e.target.value)}
                        placeholder="Ex: Prata GT"
                        className="w-full bg-[#131313] text-on-surface text-sm px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Combustível</label>
                      <select 
                        value={vForm.fuel || 'Gasolina'} 
                        onChange={e => handleFieldChange('fuel', e.target.value)}
                        className="w-full bg-[#131313] text-on-surface text-sm px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                      >
                        {FUEL_TYPES.map(f => (
                          <option key={f} value={f}>{f}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Tipo de Câmbio</label>
                      <select 
                        value={vForm.transmission || 'Automático'} 
                        onChange={e => handleFieldChange('transmission', e.target.value)}
                        className="w-full bg-[#131313] text-on-surface text-sm px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                      >
                        {TRANSMISSION_TYPES.map(t => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Categoria de Carroceria</label>
                      <select 
                        value={vForm.category || 'Esportivo'} 
                        onChange={e => handleFieldChange('category', e.target.value)}
                        className="w-full bg-[#131313] text-on-surface text-sm px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                      >
                        {CATEGORIES_LIST.map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Placa (Opcional)</label>
                      <input 
                        type="text" 
                        value={vForm.plate || ''}
                        onChange={e => handleFieldChange('plate', e.target.value)}
                        placeholder="Ex: PRG9110"
                        className="w-full bg-[#131313] text-on-surface text-sm px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                      />
                    </div>

                  </div>

                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Descrição Exclusiva do Veículo</label>
                    <textarea 
                      value={vForm.description || ''}
                      onChange={e => handleFieldChange('description', e.target.value)}
                      placeholder="Descreva detalhes como único dono, histórico de revisões em concessionárias e estado de zero quilômetro..."
                      className="w-full bg-[#131313] text-on-surface text-sm p-3 rounded focus:outline-none focus:border-primary border-b border-outline h-32 resize-none"
                    />
                  </div>

                </div>

                {/* Multiple Checklist Features */}
                <div className="bg-[#1c1b1b] p-6 rounded-xl border border-outline-variant/20 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-primary"><CheckCircle size={18} /></span>
                    <h3 className="text-base font-bold font-display text-on-surface uppercase tracking-wider">Opcionais e Conforto (Seleção Múltipla)</h3>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-[#131313] p-4 rounded max-h-80 overflow-y-auto">
                    {VEHICLE_OPTIONS_LIST.map((opt, idx) => {
                      const isChecked = (vForm.options || []).includes(opt);
                      return (
                        <label key={idx} className="flex items-center gap-2.5 p-2 bg-[#1c1b1b]/80 hover:bg-[#201f1f] rounded text-xs select-none cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={isChecked}
                            onChange={() => handleToggleOption(opt)}
                            className="w-4 h-4 text-primary bg-[#131313] border-outline rounded focus:ring-0 focus:ring-offset-0"
                          />
                          <span className={isChecked ? 'text-[#f2ca50] font-semibold' : 'text-on-surface-variant'}>{opt}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Trigger Action Form buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t border-outline-variant/15">
                  <button 
                    type="button" 
                    onClick={cancelForm} 
                    className="px-6 py-3 bg-[#1c1b1b] text-on-surface hover:bg-[#262525] rounded-xl text-sm font-bold border border-outline-variant/35"
                  >
                    RASCUNHO / CANCELAR
                  </button>
                  <button 
                    type="submit" 
                    className="px-8 py-3 bg-primary hover:bg-gold-600 text-[#241a00] rounded-xl font-bold text-sm shadow-xl shadow-primary/10 tracking-wider"
                  >
                    {isAddingNew ? 'PUBLICAR NO PORTAL' : 'SALVAR ALTERAÇÕES'}
                  </button>
                </div>

              </form>
            ) : (
                /* Inventory Table Display */
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-[#1c1b1b] p-4 rounded-xl">
                  <div className="text-sm font-semibold text-on-surface-variant">
                    Exibindo <span className="text-primary font-bold">{vehicles.length}</span> veículos disponíveis no estoque público.
                  </div>
                  <button 
                    onClick={startAdd} 
                    className="bg-primary hover:bg-[#d4af37] text-black font-bold text-xs uppercase px-4 py-2 rounded-lg flex items-center gap-2 cursor-pointer"
                  >
                    <Plus size={14} /> Cadastrar Novo Veículo
                  </button>
                </div>

                <div className="overflow-x-auto rounded-xl border border-outline-variant/20 bg-[#1c1b1b]">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-outline-variant/35 bg-[#131313] text-on-surface-variant font-bold text-[11px] uppercase tracking-wider">
                        <th className="p-4">Carro</th>
                        <th className="p-4">Preço</th>
                        <th className="p-4">Ano</th>
                        <th className="p-4">KM / Combustível</th>
                        <th className="p-4 text-center">⭐ Destaque</th>
                        <th className="p-4 text-center">Visibilidade</th>
                        <th className="p-4 text-center">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/15">
                      {vehicles.map(v => (
                        <tr key={v.id} className="hover:bg-[#201f1f] transition-all">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <img 
                                src={v.images[v.mainImageIndex || 0] || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=300'} 
                                alt={v.model} 
                                className="w-14 h-10 object-cover bg-black rounded"
                              />
                              <div>
                                <h4 className="font-bold text-on-surface line-clamp-1">{v.brand} {v.model}</h4>
                                <span className="text-[11px] text-on-surface-variant block">{v.version}</span>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 text-primary font-extrabold whitespace-nowrap">
                            R$ {v.price.toLocaleString('pt-BR')}
                          </td>
                          <td className="p-4 text-on-surface-variant whitespace-nowrap">
                            {v.year} / {v.modelYear}
                          </td>
                          <td className="p-4 whitespace-nowrap">
                            <p className="text-xs text-on-surface font-semibold">{v.mileage.toLocaleString('pt-BR')} KM</p>
                            <span className="text-[10px] text-[#ffe088] font-bold bg-[#3a3939]/30 px-1.5 py-0.5 rounded uppercase">{v.fuel}</span>
                          </td>
                          <td className="p-4 text-center">
                            <button 
                              type="button" 
                              onClick={() => toggleFeatured(v.id)}
                              className={`p-1.5 rounded-full transition-colors ${v.isFeatured ? 'text-[#ffe088] bg-primary/10' : 'text-on-surface-variant/40 hover:text-primary'}`}
                            >
                              ★
                            </button>
                          </td>
                          <td className="p-4 text-center">
                            <button 
                              type="button" 
                              onClick={() => handleToggleSold(v.id)}
                              className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase transition-colors inline-block ${
                                v.status === 'Disponível' ? 'bg-[#2a4d32] text-[#81c784]' : 'bg-[#4d2a2a] text-[#f48fb1]'
                              }`}
                            >
                              {v.status}
                            </button>
                          </td>
                          <td className="p-4">
                            <div className="flex justify-center items-center gap-2">
                              <button 
                                onClick={() => startEdit(v)}
                                className="p-1.5 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                                title="Editar Cadastro"
                              >
                                <Edit size={16} />
                              </button>
                              <button 
                                onClick={() => handleDeleteVehicle(v.id)}
                                className="p-1.5 text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                                title="Excluir Veículo"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 3. LEADS */}
        {activeTab === 'leads' && (
          <div className="space-y-4">
            <div className="bg-[#1c1b1b] p-4 rounded-xl flex justify-between items-center">
              <span className="text-xs font-semibold text-on-surface-variant">
                Gerencie <span className="text-primary font-bold">{leads.length}</span> contatos recebidos das Landing Pages e Chat Flutuante.
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {leads.map(l => (
                <div key={l.id} className="glass-card p-5 rounded-xl border border-outline-variant/20 flex flex-col justify-between hover:border-primary/30 transition-all gap-4">
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                        l.status === 'Novo' ? 'bg-[#93000a] text-[#ffdad6]' : l.status === 'Em Atendimento' ? 'bg-primary/20 text-[#ffe088]' : 'bg-[#353534] text-on-surface-variant'
                      }`}>
                        {l.status}
                      </span>
                      <span className="text-[10px] text-on-surface-variant font-medium">
                        {new Date(l.createdAt).toLocaleDateString('pt-BR')} - {new Date(l.createdAt).toLocaleTimeString('pt-BR', { hour:'2-digit', minute:'2-digit' })}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-base font-bold text-on-surface">{l.clientName}</h4>
                      <p className="text-xs text-[#ffe088] font-bold uppercase tracking-wider">{l.type} - {l.vehicleLabel || 'Dúvida Geral / Negociação'}</p>
                    </div>

                    <div className="bg-[#131313]/50 p-2.5 rounded text-xs text-on-surface-variant italic font-medium leading-relaxed">
                      "{l.message}"
                    </div>

                    <div className="space-y-1 text-xs text-on-surface-variant/80">
                      <p className="flex items-center gap-1.5"><Phone size={12} className="text-primary" /> {l.whatsapp}</p>
                      {l.email && <p className="flex items-center gap-1.5"><Mail size={12} className="text-primary" /> {l.email}</p>}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-outline-variant/15 flex justify-between items-center">
                    <div className="flex items-center gap-1">
                      <select 
                        value={l.status}
                        onChange={e => handleUpdateLeadStatus(l.id, e.target.value as Lead['status'])}
                        className="bg-[#2a2a2a] text-on-surface text-[10px] font-bold px-2 py-1 rounded"
                      >
                        <option value="Novo">Novo</option>
                        <option value="Em Atendimento">Fale Conosco</option>
                        <option value="Arquivado">Concluído</option>
                      </select>
                    </div>

                    <div className="flex gap-2">
                      <a 
                        href={`https://api.whatsapp.com/send?phone=55${l.whatsapp.replace(/\D/g, '')}&text=Olá ${l.clientName}, aqui é da Premium Motors.`}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="bg-[#25D366] text-white p-1.5 rounded hover:scale-105 transition-transform text-xs font-bold flex items-center gap-1"
                      >
                        Responder Whatsapp
                      </a>
                      <button 
                        onClick={() => handleDeleteLead(l.id)}
                        className="p-1.5 text-error hover:bg-[#3d1313] rounded transition-colors cursor-pointer"
                        title="Deletar permanentemente"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                </div>
              ))}
              {leads.length === 0 && (
                <div className="col-span-full py-16 text-center text-on-surface-variant font-medium text-sm italic bg-[#1c1b1b] rounded-xl border border-dashed border-outline-variant/30">
                  Nenhum lead recebido. Promova o site no Google Ads ou Meta Ads!
                </div>
              )}
            </div>
          </div>
        )}

        {/* 4. FINANCING APPLICATIONS */}
        {activeTab === 'financing' && (
          <div className="space-y-4">
            <div className="overflow-x-auto rounded-xl border border-outline-variant/20 bg-[#1c1b1b]">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-outline-variant/35 bg-[#131313] text-on-surface-variant font-bold text-[11px] uppercase tracking-wider">
                    <th className="p-4">Cliente / CPF</th>
                    <th className="p-4">Carro Almejado</th>
                    <th className="p-4 text-right">Entrada Planejada</th>
                    <th className="p-4 text-center">Parcelas</th>
                    <th className="p-4 text-center">Ficha de Crédito</th>
                    <th className="p-4 text-center">Status</th>
                    <th className="p-4 text-center">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/15">
                  {financingApps.map(fa => (
                    <tr key={fa.id} className="hover:bg-[#201f1f]">
                      <td className="p-4">
                        <h4 className="font-bold text-on-surface">{fa.clientName}</h4>
                        <span className="text-xs text-on-surface-variant block font-mono">CPF: {fa.cpf} • WhatsApp: {fa.whatsapp}</span>
                      </td>
                      <td className="p-4 font-semibold text-[#ffe088]">
                        {fa.vehicleLabel}
                      </td>
                      <td className="p-4 text-right primary font-mono font-bold text-primary">
                        R$ {fa.entryValue.toLocaleString('pt-BR')}
                      </td>
                      <td className="p-4 text-center font-bold">
                        {fa.installments}x
                      </td>
                      <td className="p-4 text-center">
                        <span className="text-[10px] text-on-surface-variant">
                          {new Date(fa.createdAt).toLocaleDateString('pt-BR')}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <span className={`px-2 py-1 rounded-[4px] text-[10px] font-bold uppercase ${
                          fa.status === 'Pendente' ? 'bg-primary/20 text-[#ffe088]' : fa.status === 'Aprovado' ? 'bg-[#2a4d32] text-[#81c784]' : 'bg-[#4d2a2a] text-[#f48fb1]'
                        }`}>
                          {fa.status}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <div className="inline-flex gap-2">
                          <button 
                            onClick={() => handleUpdateFinancingStatus(fa.id, 'Aprovado')} 
                            className="bg-[#2e7d32] hover:bg-[#1b5e20] text-white text-[10px] font-bold px-2 py-1 rounded cursor-pointer"
                          >
                            Aprovar
                          </button>
                          <button 
                            onClick={() => handleUpdateFinancingStatus(fa.id, 'Recusado')} 
                            className="bg-[#c2185b] hover:bg-[#880e4f] text-white text-[10px] font-bold px-2 py-1 rounded cursor-pointer"
                          >
                            Reprovar
                          </button>
                          <a 
                            href={`https://api.whatsapp.com/send?phone=55${fa.whatsapp.replace(/\D/g, '')}&text=Olá ${fa.clientName}, recebemos a sua ficha cadastral para comprar o carro.`}
                            target="_blank"
                            referrerPolicy="no-referrer"
                            className="bg-[#25D366] text-white p-1 rounded hover:scale-105"
                          >
                            Zap
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {financingApps.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-on-surface-variant font-medium text-sm italic">
                        Nenhuma simulação cadastrada na fila.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 4.5 BRANDS MANAGEMENT (GERENCIAMENTO DE MARCAS/FABRICANTES) */}
        {activeTab === 'brands' && (
          <div className="space-y-6">
            {isAddingBrand && (
              <form onSubmit={handleSaveBrand} className="bg-[#1c1b1b] p-6 rounded-xl border border-outline-variant/30 space-y-4 max-w-xl animate-fade-in">
                <div className="flex justify-between items-center border-b border-outline-variant/15 pb-2">
                  <h3 className="text-base font-bold font-display text-on-surface uppercase tracking-wider flex items-center gap-2">
                    <Tag size={16} className="text-primary" />
                    {editingBrand ? `Editar Fabricante: ${editingBrand.name}` : 'Cadastrar Novo Fabricante'}
                  </h3>
                  <button
                    type="button"
                    onClick={cancelBrandForm}
                    className="text-on-surface-variant hover:text-on-surface p-1 rounded-full transition-colors cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Nome do Fabricante *</label>
                    <input
                      type="text"
                      value={bName}
                      onChange={e => setBName(e.target.value)}
                      placeholder="Ex: Porsche, Audi, BMW"
                      className="w-full bg-[#131313] text-on-surface text-sm px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Logo / Emblema do Fabricante</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Left: Input sources */}
                      <div className="space-y-3">
                        {/* Source A: Direct Upload from Computer/Phone */}
                        <div>
                          <span className="block text-[10px] font-bold text-[#f2ca50] uppercase tracking-wider mb-1">Enviar foto do seu dispositivo:</span>
                          <label className="flex flex-col items-center justify-center p-3 bg-[#131313] hover:bg-[#1f1f1f] border border-dashed border-outline-variant/50 rounded cursor-pointer transition-colors text-center">
                            <ImageIcon size={18} className="text-[#f2ca50]/80 mb-1" />
                            <span className="text-[10px] font-semibold text-on-surface">Upload PNG/JPG</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleLogoFileChange}
                              className="hidden"
                            />
                          </label>
                        </div>

                        {/* Source B: Paste Link */}
                        <div>
                          <span className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">Ou cole uma URL da imagem:</span>
                          <input
                            type="text"
                            value={bLogo}
                            onChange={e => setBLogo(e.target.value)}
                            placeholder="https://exemplo.com/emblema.png"
                            className="w-full bg-[#131313] text-on-surface text-xs px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                          />
                        </div>
                      </div>

                      {/* Right: Preview box */}
                      <div className="flex flex-col items-center justify-center border border-outline-variant/15 rounded bg-[#131313]/60 p-4">
                        <span className="text-[9px] font-bold uppercase text-on-surface-variant mb-2">Visualização do Emblema</span>
                        {bLogo ? (
                          <div className="relative group/logo">
                            <img src={bLogo} referrerPolicy="no-referrer" className="w-20 h-20 object-contain p-1" alt="Logo preview" />
                            <button
                              type="button"
                              onClick={() => setBLogo('')}
                              className="absolute -top-1.5 -right-1.5 p-1 bg-red-600 text-white rounded-full hover:bg-red-700 transition cursor-pointer"
                              title="Limpar logo"
                            >
                              <X size={10} />
                            </button>
                          </div>
                        ) : (
                          <div className="w-16 h-16 rounded-full border border-dashed border-outline-variant/30 flex items-center justify-center text-xs text-on-surface-variant font-mono font-bold">
                            {bName ? bName.substring(0, 2).toUpperCase() : 'SEM LOGO'}
                          </div>
                        )}
                        <span className="text-[8px] text-on-surface-variant/70 mt-3 text-center">Tamanho ideal: quadrado com fundo transparente PNG</span>
                      </div>
                    </div>
                  </div>

                  {/* Toggle Visibility on site */}
                  <div className="flex items-center gap-3 pt-2">
                    <input
                      type="checkbox"
                      id="brand-visible"
                      checked={bVisible}
                      onChange={e => setBVisible(e.target.checked)}
                      className="w-4 h-4 rounded text-primary focus:ring-0 bg-[#131313] border-outline"
                    />
                    <label htmlFor="brand-visible" className="text-xs font-bold text-on-surface cursor-pointer select-none uppercase tracking-wide">
                      Exibir esta marca nos filtros & barra do site principal
                    </label>
                  </div>
                </div>

                {brandError && (
                  <p className="text-xs text-error font-extrabold">{brandError}</p>
                )}

                <div className="flex gap-2.5 pt-2 justify-end">
                  <button
                    type="button"
                    onClick={cancelBrandForm}
                    className="px-4 py-2 bg-[#201f1f] text-on-surface hover:bg-[#2d2c2c] rounded text-xs border border-outline-variant/20 font-bold cursor-pointer transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-primary hover:bg-gold-600 text-black rounded text-xs font-black cursor-pointer transition-colors"
                  >
                    {editingBrand ? 'Atualizar Fabricante' : 'Salvar Fabricante'}
                  </button>
                </div>
              </form>
            )}

            {/* List and Grid of Brands */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center pb-2 border-b border-outline-variant/10 gap-2">
                <span className="text-[10px] text-primary font-black uppercase tracking-widest">
                  Marcas Cadastradas ({brands.length})
                </span>
                <span className="text-xs text-on-surface-variant font-medium">
                  Clique no botão de exibição "Olho" para ocultar ou exibir a marca no site principal instantaneamente.
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {brands.map((br) => {
                  const vehicleCount = vehicles.filter(v => v.brand.toLowerCase() === br.name.toLowerCase()).length;
                  const isBrVisible = br.visible !== false;

                  return (
                    <div 
                      key={br.name} 
                      className={`glass-card p-4 rounded-xl border flex flex-col items-center justify-between text-center transition-all duration-200 relative group/card ${
                        isBrVisible 
                          ? 'border-outline-variant/20 hover:border-primary/45 hover:shadow-[0_4px_25px_rgba(242,202,80,0.06)]' 
                          : 'border-outline-variant/10 opacity-60 bg-black/40'
                      }`}
                    >
                      {/* Logo Container */}
                      <div className="flex flex-col items-center justify-center my-2 select-none w-full">
                        <div className={`w-14 h-14 rounded-full border border-outline-variant/10 flex items-center justify-center overflow-hidden bg-[#181818] shadow-inner mb-2.5 relative`}>
                          {br.logo ? (
                            <img src={br.logo} referrerPolicy="no-referrer" alt={br.name} className="w-full h-full object-contain p-2" />
                          ) : (
                            <span className="text-sm font-display font-black text-primary tracking-wide">
                              {br.name.substring(0, 2).toUpperCase()}
                            </span>
                          )}
                        </div>

                        <h4 className="font-display font-bold text-base text-on-surface uppercase tracking-tight truncate w-full px-1">
                          {br.name}
                        </h4>
                        
                        <span className="text-[10px] font-mono text-on-surface-variant font-semibold mt-0.5">
                          {vehicleCount} {vehicleCount === 1 ? 'veículo' : 'veículos'}
                        </span>
                      </div>

                      {/* Info & Status controls */}
                      <div className="w-full pt-3 border-t border-outline-variant/10 flex flex-col gap-2 mt-2">
                        {/* Visibility quick Switch badge */}
                        <button
                          type="button"
                          onClick={() => {
                            const updated = brands.map(b => b.name === br.name ? { ...b, visible: !isBrVisible } : b);
                            onUpdateBrands(updated);
                            triggerNotification(`Visibilidade da marca "${br.name}" atualizada.`);
                          }}
                          className={`w-full py-1.5 px-2 rounded flex items-center justify-center gap-1.5 text-[9px] font-extrabold uppercase transition-colors cursor-pointer ${
                            isBrVisible 
                              ? 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20' 
                              : 'bg-on-surface-variant/10 text-on-surface-variant/80 hover:bg-on-surface-variant/20'
                          }`}
                          title={isBrVisible ? "Ocultar do site principal" : "Exibir no site principal"}
                        >
                          {isBrVisible ? (
                            <>
                              <Eye size={11} /> Exibido no Site
                            </>
                          ) : (
                            <>
                              <EyeOff size={11} /> Ocultado
                            </>
                          )}
                        </button>

                        {/* Action buttons (Edit & Delete) */}
                        <div className="flex gap-1 w-full">
                          <button
                            type="button"
                            onClick={() => {
                              handleEditBrand(br);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="flex-1 bg-[#252525] hover:bg-[#323232] text-on-surface py-1 rounded text-[10px] uppercase font-bold transition-colors cursor-pointer flex items-center justify-center gap-1"
                          >
                            <Edit size={10} /> Editar
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteBrand(br)}
                            className="bg-red-950/20 text-red-400 hover:bg-red-950/50 hover:text-red-300 p-1.5 rounded transition-colors cursor-pointer flex items-center justify-center"
                            title="Excluir fabricante"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* 5. SETTINGS (CADASTRO EXCLUSIVO DA EMPRESA & LOJA) */}
        {activeTab === 'settings' && (
          <form onSubmit={handleSaveCompany} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Business Data panel */}
            <div className="bg-[#1c1b1b] p-6 rounded-xl border border-outline-variant/20 space-y-4">
              <div className="flex items-center gap-2 border-b border-outline-variant/15 pb-2">
                <span className="text-primary"><Settings size={18} /></span>
                <h3 className="text-base font-bold font-display text-on-surface uppercase tracking-wider">Identidade da Loja & Contatos</h3>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Nome Fantasia da Empresa</label>
                  <input 
                    type="text" 
                    value={compName}
                    onChange={e => setCompName(e.target.value)}
                    className="w-full bg-[#131313] text-on-surface text-sm px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Logo da Loja (URL da Imagem)</label>
                      <input 
                        type="text" 
                        value={compLogo}
                        onChange={e => setCompLogo(e.target.value)}
                        placeholder="Ex: https://link.com/logo.png"
                        className="w-full bg-[#131313] text-on-surface text-xs px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline mb-2"
                      />
                    </div>
                    
                    <div className="p-1">
                      <span className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">Ou Enviar do Celular/PC:</span>
                      <DeviceImageUploader 
                        id="settings-logo-upload"
                        label="Escolher imagem para Logo"
                        onUploadSuccess={(base64) => setCompLogo(base64)}
                        helperText="Use formato quadrado/horizontal com fundo transparente"
                      />
                    </div>
                    
                    {compLogo ? (
                      <div className="mt-2 p-2 bg-[#131313] rounded flex items-center justify-center border border-outline-variant/20 h-16">
                        <img src={compLogo} alt="Logo preview" className="max-h-12 object-contain" onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }} />
                      </div>
                    ) : (
                      <span className="text-[10px] text-on-surface-variant italic mt-1 block">Sem logo (usando marca em texto)</span>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Imagem de Capa / Showroom (URL)</label>
                      <input 
                        type="text" 
                        value={compCover}
                        onChange={e => setCompCover(e.target.value)}
                        placeholder="Ex: https://link.com/cover.png"
                        className="w-full bg-[#131313] text-on-surface text-xs px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline mb-2"
                      />
                    </div>

                    <div className="p-1">
                      <span className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">Ou Enviar do Celular/PC:</span>
                      <DeviceImageUploader 
                        id="settings-cover-upload"
                        label="Escolher imagem de Capa"
                        onUploadSuccess={(base64) => setCompCover(base64)}
                        helperText="Use imagem retangular de alta qualidade"
                      />
                    </div>
                    
                    {compCover && (
                      <div className="mt-2 rounded overflow-hidden border border-outline-variant/20 h-16">
                        <img src={compCover} alt="Cover preview" className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Descrição Comercial (Sobre Nós)</label>
                  <textarea 
                    value={compDesc}
                    onChange={e => setCompDesc(e.target.value)}
                    className="w-full bg-[#131313] text-on-surface text-xs p-3 rounded focus:outline-none focus:border-primary border-b border-outline h-24 resize-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">WhatsApp de Contato</label>
                    <input 
                      type="text" 
                      value={compWhatsApp}
                      onChange={e => setCompWhatsApp(e.target.value)}
                      placeholder="11987654321"
                      className="w-full bg-[#131313] text-on-surface text-sm px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Telefone Fixo</label>
                    <input 
                      type="text" 
                      value={compPhone}
                      onChange={e => setCompPhone(e.target.value)}
                      className="w-full bg-[#131313] text-on-surface text-sm px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">E-mail Comercial</label>
                  <input 
                    type="email" 
                    value={compEmail}
                    onChange={e => setCompEmail(e.target.value)}
                    className="w-full bg-[#131313] text-on-surface text-sm px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Endereço Físico Completo</label>
                  <input 
                    type="text" 
                    value={compAddr}
                    onChange={e => setCompAddr(e.target.value)}
                    className="w-full bg-[#131313] text-on-surface text-xs px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Link Integrado Google Maps (URL / Share)</label>
                  <input 
                    type="text" 
                    value={compMaps}
                    onChange={e => setCompMaps(e.target.value)}
                    placeholder="https://maps.google.com/..."
                    className="w-full bg-[#131313] text-on-surface text-xs px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Horários de Atendimento</label>
                  <input 
                    type="text" 
                    value={compHours}
                    onChange={e => setCompHours(e.target.value)}
                    className="w-full bg-[#131313] text-primary text-sm px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                  />
                </div>

                <div className="border-t border-outline-variant/15 pt-4 space-y-4">
                  <span className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Atalhos de Redes Sociais</span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-on-surface-variant mb-1 flex items-center gap-1.5">
                        <Instagram size={14} className="text-primary" /> Instagram
                      </label>
                      <input 
                        type="text" 
                        value={compInstagram}
                        onChange={e => setCompInstagram(e.target.value)}
                        placeholder="@premiummotors"
                        className="w-full bg-[#131313] text-on-surface text-xs px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-on-surface-variant mb-1 flex items-center gap-1.5">
                        <Facebook size={14} className="text-blue-500" /> Facebook
                      </label>
                      <input 
                        type="text" 
                        value={compFacebook}
                        onChange={e => setCompFacebook(e.target.value)}
                        placeholder="premiummotors"
                        className="w-full bg-[#131313] text-on-surface text-xs px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-on-surface-variant mb-1 flex items-center gap-1.5">
                        <Youtube size={14} className="text-red-500" /> YouTube
                      </label>
                      <input 
                        type="text" 
                        value={compYoutube}
                        onChange={e => setCompYoutube(e.target.value)}
                        placeholder="canal_link"
                        className="w-full bg-[#131313] text-on-surface text-xs px-3 py-2 rounded focus:outline-none focus:border-primary border-b border-outline"
                      />
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Custom Theme Colors & SEO panel */}
            <div className="space-y-6">
              
              {/* Dynamic Theme Colors */}
              <div className="bg-[#1c1b1b] p-6 rounded-xl border border-outline-variant/20 space-y-4">
                <div className="flex items-center gap-2 border-b border-outline-variant/15 pb-2">
                  <span className="text-primary"><SlidersHorizontal size={18} /></span>
                  <h4 className="text-base font-bold font-display text-on-surface uppercase tracking-wider">Identidade Visual & Cores do Cliente</h4>
                </div>

                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Defina os tons primários (Destaques), plano de fundo e superfícies do showroom de automóveis para personalizar a vitrine de acordo com a preferência do cliente.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1.5 flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full border border-white" style={{ backgroundColor: compPrimaryColor }}></span>
                      Cor Primária
                    </label>
                    <div className="flex gap-1.5 ">
                      <input 
                        type="color" 
                        value={compPrimaryColor}
                        onChange={e => setCompPrimaryColor(e.target.value)}
                        className="w-8 h-8 rounded bg-transparent cursor-pointer border border-[#2d2d30] p-0"
                      />
                      <input 
                        type="text" 
                        value={compPrimaryColor}
                        onChange={e => setCompPrimaryColor(e.target.value)}
                        className="w-full bg-[#131313] text-on-surface text-[11px] px-1 py-1 rounded focus:outline-none border-b border-outline font-mono text-center"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1.5 flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full border border-white" style={{ backgroundColor: compSecondaryColor }}></span>
                      Cor de Cards
                    </label>
                    <div className="flex gap-1.5">
                      <input 
                        type="color" 
                        value={compSecondaryColor}
                        onChange={e => setCompSecondaryColor(e.target.value)}
                        className="w-8 h-8 rounded bg-transparent cursor-pointer border border-[#2d2d30] p-0"
                      />
                      <input 
                        type="text" 
                        value={compSecondaryColor}
                        onChange={e => setCompSecondaryColor(e.target.value)}
                        className="w-full bg-[#131313] text-on-surface text-[11px] px-1 py-1 rounded focus:outline-none border-b border-outline font-mono text-center"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1.5 flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full border border-white" style={{ backgroundColor: compBackgroundColor }}></span>
                      Fundo do Site
                    </label>
                    <div className="flex gap-1.5">
                      <input 
                        type="color" 
                        value={compBackgroundColor}
                        onChange={e => setCompBackgroundColor(e.target.value)}
                        className="w-8 h-8 rounded bg-transparent cursor-pointer border border-[#2d2d30] p-0"
                      />
                      <input 
                        type="text" 
                        value={compBackgroundColor}
                        onChange={e => setCompBackgroundColor(e.target.value)}
                        className="w-full bg-[#131313] text-on-surface text-[11px] px-1 py-1 rounded focus:outline-none border-b border-outline font-mono text-center"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1.5 flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full border border-white" style={{ backgroundColor: compHeaderColor }}></span>
                      Fundo Barra Topo
                    </label>
                    <div className="flex gap-1.5">
                      <input 
                        type="color" 
                        value={compHeaderColor}
                        onChange={e => setCompHeaderColor(e.target.value)}
                        className="w-8 h-8 rounded bg-transparent cursor-pointer border border-[#2d2d30] p-0"
                      />
                      <input 
                        type="text" 
                        value={compHeaderColor}
                        onChange={e => setCompHeaderColor(e.target.value)}
                        className="w-full bg-[#131313] text-on-surface text-[11px] px-1 py-1 rounded focus:outline-none border-b border-outline font-mono text-center"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1.5 flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full border border-white" style={{ backgroundColor: compTextColor }}></span>
                      Texto Principal
                    </label>
                    <div className="flex gap-1.5">
                      <input 
                        type="color" 
                        value={compTextColor}
                        onChange={e => setCompTextColor(e.target.value)}
                        className="w-8 h-8 rounded bg-transparent cursor-pointer border border-[#2d2d30] p-0"
                      />
                      <input 
                        type="text" 
                        value={compTextColor}
                        onChange={e => setCompTextColor(e.target.value)}
                        className="w-full bg-[#131313] text-on-surface text-[11px] px-1 py-1 rounded focus:outline-none border-b border-outline font-mono text-center"
                      />
                    </div>
                  </div>
                </div>

                {/* Quick Presets */}
                <div className="pt-2">
                  <span className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1.5">Paletas Rápidas Pré-definidas:</span>
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <button 
                      type="button"
                      onClick={() => {
                        setCompPrimaryColor('#D4AF37');
                        setCompSecondaryColor('#121214');
                        setCompBackgroundColor('#050505');
                        setCompHeaderColor('#1c1b1b');
                        setCompTextColor('#e5e2e1');
                      }}
                      className="p-1.5 px-2.5 rounded bg-[#131313] hover:bg-black/80 text-left border border-outline-variant/30 flex items-center justify-between cursor-pointer"
                    >
                      <span className="font-bold">Elegant Gold (Tradicional)</span>
                      <span className="flex gap-1">
                        <span className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundColor: '#D4AF37' }}></span>
                        <span className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundColor: '#121214' }}></span>
                        <span className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundColor: '#050505' }}></span>
                      </span>
                    </button>

                    <button 
                      type="button"
                      onClick={() => {
                        setCompPrimaryColor('#E53935');
                        setCompSecondaryColor('#1E1E24');
                        setCompBackgroundColor('#0B0B0C');
                        setCompHeaderColor('#151518');
                        setCompTextColor('#eceff1');
                      }}
                      className="p-1.5 px-2.5 rounded bg-[#131313] hover:bg-black/80 text-left border border-outline-variant/30 flex items-center justify-between cursor-pointer"
                    >
                      <span className="font-bold">Sport Coupé (Vermelho)</span>
                      <span className="flex gap-1">
                        <span className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundColor: '#E53935' }}></span>
                        <span className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundColor: '#1E1E24' }}></span>
                        <span className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundColor: '#0B0B0C' }}></span>
                      </span>
                    </button>

                    <button 
                      type="button"
                      onClick={() => {
                        setCompPrimaryColor('#2563EB');
                        setCompSecondaryColor('#1E1E24');
                        setCompBackgroundColor('#0F0F13');
                        setCompHeaderColor('#16161c');
                        setCompTextColor('#f1f5f9');
                      }}
                      className="p-1.5 px-2.5 rounded bg-[#131313] hover:bg-black/80 text-left border border-outline-variant/30 flex items-center justify-between cursor-pointer"
                    >
                      <span className="font-bold">Deep Luxury (Azul M)</span>
                      <span className="flex gap-1">
                        <span className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundColor: '#2563EB' }}></span>
                        <span className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundColor: '#1E1E24' }}></span>
                        <span className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundColor: '#0F0F13' }}></span>
                      </span>
                    </button>

                    <button 
                      type="button"
                      onClick={() => {
                        setCompPrimaryColor('#10B981');
                        setCompSecondaryColor('#17171D');
                        setCompBackgroundColor('#0A0A0C');
                        setCompHeaderColor('#121217');
                        setCompTextColor('#e2f1e9');
                      }}
                      className="p-1.5 px-2.5 rounded bg-[#131313] hover:bg-black/80 text-left border border-outline-variant/30 flex items-center justify-between cursor-pointer"
                    >
                      <span className="font-bold">Acid Lime (Verde)</span>
                      <span className="flex gap-1">
                        <span className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundColor: '#10B981' }}></span>
                        <span className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundColor: '#17171D' }}></span>
                        <span className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundColor: '#0A0A0C' }}></span>
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Controle de Acesso (Login & Senha) */}
              <div className="bg-[#1c1b1b] p-6 rounded-xl border border-outline-variant/20 space-y-4">
                <div className="flex items-center gap-2 border-b border-outline-variant/15 pb-2">
                  <span className="text-primary"><KeyRound id="settings-credentials-icon" size={18} /></span>
                  <h3 id="settings-credentials-title" className="text-base font-bold font-display text-on-surface uppercase tracking-wider">Controle de Acesso do Admin</h3>
                </div>

                <p id="settings-credentials-desc" className="text-xs text-on-surface-variant leading-relaxed">
                  Modifique o nome de usuário e a senha secreta para gerenciar e administrar este site. O usuário padrão é <strong className="text-primary">admin</strong> e a senha padrão é <strong className="text-primary">admin</strong>.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label id="label-settings-username" className="block text-xs font-bold text-on-surface-variant uppercase mb-1.5">
                      Novo Usuário de Acesso
                    </label>
                    <input 
                      type="text" 
                      id="input-settings-username"
                      value={adminUsernameSetting}
                      onChange={e => setAdminUsernameSetting(e.target.value)}
                      placeholder="Ex: admin"
                      className="w-full bg-[#131313] text-on-surface text-xs px-3 py-2.5 rounded focus:outline-none focus:border-primary border-b border-outline"
                      required
                    />
                  </div>

                  <div>
                    <label id="label-settings-password" className="block text-xs font-bold text-on-surface-variant uppercase mb-1.5">
                      Nova Senha Secreta
                    </label>
                    <input 
                      type="password" 
                      id="input-settings-password"
                      value={adminPasswordSetting}
                      onChange={e => setAdminPasswordSetting(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-[#131313] text-on-surface text-xs px-3 py-2.5 rounded focus:outline-none focus:border-primary border-b border-outline"
                      required
                    />
                  </div>
                </div>

                <span id="settings-credentials-hint" className="text-[10px] text-on-surface-variant/70 italic block leading-relaxed">
                  As novas credenciais serão aplicadas e gravadas de forma persistente assim que você clicar em "Salvar Tudo & Sincronizar Portal" abaixo.
                </span>
              </div>

              {/* Advanced SEO panel */}
              <div className="bg-[#1c1b1b] p-6 rounded-xl border border-outline-variant/20 space-y-4">
                <div className="flex items-center gap-2 border-b border-outline-variant/15 pb-2">
                  <span className="text-primary"><Activity size={18} /></span>
                  <h3 className="text-base font-bold font-display text-on-surface uppercase tracking-wider">Otimização SEO, Pixel Ads & Campanhas</h3>
                </div>

                <div className="space-y-4 text-xs">
                  
                  <div>
                    <label className="block font-bold text-on-surface-variant uppercase mb-1">Tag de Título SEO Secundária</label>
                    <input 
                      type="text" 
                      value={compSeoTitle}
                      onChange={e => setCompSeoTitle(e.target.value)}
                      className="w-full bg-[#131313] text-on-surface text-xs p-2.5 rounded focus:outline-none border-b border-outline"
                    />
                    <span className="text-[10px] text-on-surface-variant mt-1 block leading-relaxed">Exibido na aba do navegador e nos motores de busca (Google).</span>
                  </div>

                  <div>
                    <label className="block font-bold text-on-surface-variant uppercase mb-1">Descrição de Busca (SEO Meta Description)</label>
                    <textarea 
                      value={compSeoDesc}
                      onChange={e => setCompSeoDesc(e.target.value)}
                      className="w-full bg-[#131313] text-on-surface text-xs p-2.5 rounded focus:outline-none border-b border-outline h-20 resize-none"
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1.5 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Google Analytics ID (Tag Global)
                        </label>
                        <input 
                          type="text" 
                          value={compGA}
                          onChange={e => setCompGA(e.target.value)}
                          placeholder="Ex: G-XXXXXXXXXX"
                          className="w-full bg-[#131313] text-on-surface text-xs p-3 rounded focus:outline-none border-b border-outline h-11"
                        />
                        <span className="text-[10px] text-on-surface-variant/70 mt-1 block leading-relaxed">
                          ID de monitoramento direto para tráfego e visualizações (Google Analytics v4).
                        </span>
                      </div>

                      <div className="opacity-0 pointer-events-none hidden md:block"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1.5 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span> Script do Facebook Pixel
                        </label>
                        <textarea 
                          value={compPixel}
                          onChange={e => setCompPixel(e.target.value)}
                          placeholder="Cole aqui o ID ou script completo do Facebook Pixel (<!-- Facebook Pixel Code --> ...)"
                          className="w-full bg-[#111] text-[#81c784] font-mono text-[10px] p-3 rounded focus:outline-none border border-outline/35 h-32 focus:border-primary"
                        />
                        <span className="text-[10px] text-on-surface-variant/70 mt-1 block leading-relaxed">
                          Cole o ID numérico ou o bloco de script em JavaScript fornecido pelo Facebook Ads Manager para rastrear eventos e audiência do funil.
                        </span>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1.5 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Script do Google Tag Manager (GTM)
                        </label>
                        <textarea 
                          value={compGTM}
                          onChange={e => setCompGTM(e.target.value)}
                          placeholder="Cole o script do GTM aqui (<!-- Google Tag Manager --> ... <!-- End Google Tag Manager -->)"
                          className="w-full bg-[#111] text-[#81c784] font-mono text-[10px] p-3 rounded focus:outline-none border border-outline/35 h-32 focus:border-primary"
                        />
                        <span className="text-[10px] text-on-surface-variant/70 mt-1 block leading-relaxed">
                          Cole o código de cabeçalho (GTM script) completo para centralizar tags de rastreamento, ads, pixels secundários e mapeamento de conversões.
                        </span>
                      </div>
                    </div>
                  </div>

                </div>
                
                <div className="pt-4">
                  <button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-gold-600 text-[#1a1400] font-bold py-3 rounded-lg flex items-center justify-center gap-2 text-sm shadow cursor-pointer uppercase tracking-wider"
                  >
                    <Save size={16} /> Salvar Tudo & Sincronizar Portal
                  </button>
                </div>

              </div>

            </div>

          </form>
        )}

      </main>

    </div>
  );
}
