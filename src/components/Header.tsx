import React from 'react';
import { Briefcase, Building2, ExternalLink, FileText, PlusCircle, Search, Sparkles } from 'lucide-react';

interface HeaderProps {
  activeTab: 'portales' | 'fichas' | 'crear' | 'calculadora' | 'guia';
  setActiveTab: (tab: 'portales' | 'fichas' | 'crear' | 'calculadora' | 'guia') => void;
  fichasCount: number;
  onOpenCreateModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  fichasCount,
  onOpenCreateModal,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-b-2 border-[#1A1A1A]">
      {/* Top Editorial Eyebrow Bar */}
      <div className="bg-[#1A1A1A] text-[#FAF9F6] text-[11px] px-4 py-1.5 font-mono">
        <div className="flex items-center justify-between max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-bold tracking-[0.2em] uppercase bg-white/15 px-1.5 py-0.5 rounded-xs">
              EDICIÓN COLOMBIA 2024
            </span>
            <span className="text-white/80 hidden sm:inline text-[11px]">
              Servicio Público de Empleo (SPE) • Bogotá Trabaja • Estrategia LinkedIn 24h
            </span>
          </div>
          <div className="text-right text-[10px] tracking-widest uppercase opacity-70 font-sans font-bold">
            BOGOTÁ, D.C.
          </div>
        </div>
      </div>

      {/* Main Editorial Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
          {/* Logo & Brand - Editorial Header */}
          <div className="flex items-baseline gap-4">
            <button
              onClick={() => setActiveTab('portales')}
              className="text-left group focus:outline-none"
            >
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase opacity-60 block font-sans">
                Plataforma de Articulación Laboral
              </span>
              <div className="flex items-baseline gap-2">
                <h1 className="text-2xl sm:text-3xl font-serif italic font-bold tracking-tight text-[#1A1A1A] group-hover:opacity-80 transition-opacity">
                  EmpleoCol
                </h1>
                <span className="text-[10px] font-mono border border-[#1A1A1A]/30 px-1.5 py-0.5 rounded-full text-[#1A1A1A]/80">
                  Ficha Técnica
                </span>
              </div>
            </button>
          </div>

          {/* Navigation Links & Action Button */}
          <div className="flex items-center justify-between sm:justify-end gap-3 flex-wrap">
            <nav className="flex items-center gap-1 border-b sm:border-b-0 border-black/10 pb-2 sm:pb-0">
              <button
                onClick={() => setActiveTab('portales')}
                className={`px-3 py-1.5 text-xs font-semibold tracking-wide uppercase transition-all ${
                  activeTab === 'portales'
                    ? 'bg-[#1A1A1A] text-[#FAF9F6] shadow-xs'
                    : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-black/5'
                }`}
              >
                01. Portales Oficiales
              </button>

              <button
                onClick={() => setActiveTab('fichas')}
                className={`px-3 py-1.5 text-xs font-semibold tracking-wide uppercase transition-all ${
                  activeTab === 'fichas'
                    ? 'bg-[#1A1A1A] text-[#FAF9F6] shadow-xs'
                    : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-black/5'
                }`}
              >
                02. Banco de Fichas ({fichasCount})
              </button>

              <button
                onClick={() => setActiveTab('calculadora')}
                className={`px-3 py-1.5 text-xs font-semibold tracking-wide uppercase transition-all hidden md:inline-block ${
                  activeTab === 'calculadora'
                    ? 'bg-[#1A1A1A] text-[#FAF9F6] shadow-xs'
                    : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-black/5'
                }`}
              >
                03. Calculadora
              </button>

              <button
                onClick={() => setActiveTab('guia')}
                className={`px-3 py-1.5 text-xs font-semibold tracking-wide uppercase transition-all hidden lg:inline-block ${
                  activeTab === 'guia'
                    ? 'bg-[#1A1A1A] text-[#FAF9F6] shadow-xs'
                    : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-black/5'
                }`}
              >
                04. Estrategia 24h
              </button>
            </nav>

            <button
              onClick={onOpenCreateModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#1A1A1A] hover:bg-black text-[#FAF9F6] text-xs font-bold uppercase tracking-wider border border-[#1A1A1A] transition-all active:scale-95 shadow-sm"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Publicar Ficha</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Submenu for tabs */}
      <div className="md:hidden flex items-center justify-around border-t border-black/10 bg-[#FAF9F6] px-2 py-1.5 text-[11px] font-semibold text-[#1A1A1A]/80 uppercase font-sans">
        <button
          onClick={() => setActiveTab('portales')}
          className={`px-2 py-1 ${activeTab === 'portales' ? 'border-b-2 border-[#1A1A1A] font-bold text-[#1A1A1A]' : ''}`}
        >
          Portales
        </button>
        <button
          onClick={() => setActiveTab('fichas')}
          className={`px-2 py-1 ${activeTab === 'fichas' ? 'border-b-2 border-[#1A1A1A] font-bold text-[#1A1A1A]' : ''}`}
        >
          Fichas ({fichasCount})
        </button>
        <button
          onClick={() => setActiveTab('calculadora')}
          className={`px-2 py-1 ${activeTab === 'calculadora' ? 'border-b-2 border-[#1A1A1A] font-bold text-[#1A1A1A]' : ''}`}
        >
          Calculadora
        </button>
        <button
          onClick={() => setActiveTab('guia')}
          className={`px-2 py-1 ${activeTab === 'guia' ? 'border-b-2 border-[#1A1A1A] font-bold text-[#1A1A1A]' : ''}`}
        >
          Estrategia
        </button>
      </div>
    </header>
  );
};
