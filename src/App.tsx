import React, { useState, useEffect } from 'react';
import { Ficha } from './types';
import { INITIAL_FICHAS } from './data/mockFichas';
import { Header } from './components/Header';
import { PortalesSection } from './components/PortalesSection';
import { BancoFichasSection } from './components/BancoFichasSection';
import { CalculadoraLaboral } from './components/CalculadoraLaboral';
import { EstrategiaGuia } from './components/EstrategiaGuia';
import { FichaEditorModal } from './components/FichaEditorModal';
import { FichaDetailModal } from './components/FichaDetailModal';
import { Briefcase, Building2, ExternalLink, Heart, ShieldCheck, Sparkles } from 'lucide-react';

const STORAGE_KEY = 'empleocol_fichas_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<'portales' | 'fichas' | 'crear' | 'calculadora' | 'guia'>('portales');
  const [fichas, setFichas] = useState<Ficha[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Error loading saved fichas from localStorage:', e);
    }
    return INITIAL_FICHAS;
  });

  // Modal states
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingFicha, setEditingFicha] = useState<Ficha | null>(null);
  const [selectedFichaForDetail, setSelectedFichaForDetail] = useState<Ficha | null>(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fichas));
    } catch (e) {
      console.error('Error saving fichas to localStorage:', e);
    }
  }, [fichas]);

  // Handlers
  const handleOpenCreateModal = () => {
    setEditingFicha(null);
    setIsEditorOpen(true);
  };

  const handleSaveFicha = (savedFicha: Ficha) => {
    setFichas((prev) => {
      const index = prev.findIndex((f) => f.id === savedFicha.id);
      if (index >= 0) {
        const next = [...prev];
        next[index] = savedFicha;
        return next;
      }
      return [savedFicha, ...prev];
    });

    // If detail modal is open for this ficha, update it
    if (selectedFichaForDetail?.id === savedFicha.id) {
      setSelectedFichaForDetail(savedFicha);
    }
  };

  const handleEditFicha = (fichaToEdit: Ficha) => {
    setSelectedFichaForDetail(null);
    setEditingFicha(fichaToEdit);
    setIsEditorOpen(true);
  };

  const handleDuplicateFicha = (source: Ficha) => {
    const duplicated: Ficha = {
      ...source,
      id: `ficha-${Date.now()}`,
      title: `${source.title} (Copia)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setFichas((prev) => [duplicated, ...prev]);
  };

  const handleDeleteFicha = (id: string) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta ficha técnica?')) {
      setFichas((prev) => prev.filter((f) => f.id !== id));
      if (selectedFichaForDetail?.id === id) {
        setSelectedFichaForDetail(null);
      }
    }
  };

  const handleResetToDefaults = () => {
    if (window.confirm('¿Deseas restaurar las fichas iniciales de ejemplo? Tus fichas personalizadas se reemplazarán.')) {
      setFichas(INITIAL_FICHAS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_FICHAS));
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] flex flex-col font-sans antialiased selection:bg-[#1A1A1A] selection:text-white">
      {/* Header Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        fichasCount={fichas.length}
        onOpenCreateModal={handleOpenCreateModal}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {activeTab === 'portales' && (
          <PortalesSection
            onOpenCreateFicha={handleOpenCreateModal}
            onSelectFichaTab={() => setActiveTab('fichas')}
          />
        )}

        {activeTab === 'fichas' && (
          <BancoFichasSection
            fichas={fichas}
            onOpenCreate={handleOpenCreateModal}
            onViewDetail={(ficha) => setSelectedFichaForDetail(ficha)}
            onEdit={handleEditFicha}
            onDuplicate={handleDuplicateFicha}
            onDelete={handleDeleteFicha}
            onResetToDefaults={handleResetToDefaults}
          />
        )}

        {activeTab === 'calculadora' && <CalculadoraLaboral />}

        {activeTab === 'guia' && (
          <EstrategiaGuia onOpenCreateFicha={handleOpenCreateModal} />
        )}
      </main>

      {/* Modals */}
      <FichaEditorModal
        isOpen={isEditorOpen}
        onClose={() => {
          setIsEditorOpen(false);
          setEditingFicha(null);
        }}
        onSave={handleSaveFicha}
        initialData={editingFicha}
      />

      <FichaDetailModal
        ficha={selectedFichaForDetail}
        isOpen={!!selectedFichaForDetail}
        onClose={() => setSelectedFichaForDetail(null)}
        onUpdateFicha={(updated) => {
          handleSaveFicha(updated);
          setSelectedFichaForDetail(updated);
        }}
        onEdit={handleEditFicha}
      />

      {/* Editorial Broadsheet Footer */}
      <footer className="bg-[#FAF9F6] border-t-2 border-[#1A1A1A] mt-16 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-black/15">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2">
                <span className="text-xl font-serif italic font-bold tracking-tight text-[#1A1A1A]">
                  EMPLEOCOL
                </span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-stone-500">
                  / EDICIÓN NACIONAL
                </span>
              </div>
              <p className="mt-2 text-xs text-stone-700 max-w-sm leading-relaxed font-sans">
                Plataforma de articulación para la búsqueda, homologación y publicación de empleo en Colombia y Bogotá D.C. Estandarizada con el Servicio Público de Empleo (SPE), Bogotá Trabaja y LinkedIn.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-stone-600 font-mono">
                <ShieldCheck className="w-4 h-4 text-emerald-800 shrink-0" />
                <span>Vacantes verificadas bajo normatividad laboral de la República de Colombia.</span>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-[0.2em] mb-3 font-sans">
                Portales Oficiales
              </h4>
              <ul className="space-y-2 text-xs text-stone-700 font-sans">
                <li>
                  <a
                    href="https://www.serviciodeempleo.gov.co/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-black hover:underline transition-colors flex items-center gap-1"
                  >
                    <span>Servicio Público de Empleo (SPE)</span>
                    <ExternalLink className="w-3 h-3 text-stone-400" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://bogotatrabaja.gov.co/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-black hover:underline transition-colors flex items-center gap-1"
                  >
                    <span>Bogotá Trabaja (Agencia Distrital)</span>
                    <ExternalLink className="w-3 h-3 text-stone-400" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/jobs/search/?f_TPR=r86400&geoId=100876405&location=Colombia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-black hover:underline transition-colors flex items-center gap-1"
                  >
                    <span>LinkedIn Colombia (Filtro 24h)</span>
                    <ExternalLink className="w-3 h-3 text-stone-400" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-[0.2em] mb-3 font-sans">
                Secciones
              </h4>
              <ul className="space-y-2 text-xs text-stone-700 font-sans">
                <li>
                  <button onClick={() => setActiveTab('portales')} className="hover:text-black hover:underline">
                    Directorio de Portales
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('fichas')} className="hover:text-black hover:underline">
                    Banco de Fichas Técnicas
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('calculadora')} className="hover:text-black hover:underline">
                    Calculadora Salarial Colombia
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('guia')} className="hover:text-black hover:underline">
                    Estrategia de Empleabilidad 24h
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-500 font-mono">
            <p>© {new Date().getFullYear()} EmpleoCol • Registro Nacional de Ocupaciones & Empleo.</p>
            <p>
              Bogotá D.C., Colombia
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
