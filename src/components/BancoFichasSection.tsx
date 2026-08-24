import React, { useState, useMemo } from 'react';
import { Ficha, FichaType, ModalityType } from '../types';
import { FichaCard } from './FichaCard';
import { LOCALIDADES_BOGOTA } from '../data/portalesData';
import { 
  Search, 
  Filter, 
  PlusCircle, 
  Sparkles, 
  Briefcase, 
  Building2, 
  FileText, 
  SlidersHorizontal,
  Download,
  RotateCcw
} from 'lucide-react';

interface BancoFichasSectionProps {
  fichas: Ficha[];
  onOpenCreate: () => void;
  onViewDetail: (ficha: Ficha) => void;
  onEdit: (ficha: Ficha) => void;
  onDuplicate: (ficha: Ficha) => void;
  onDelete: (id: string) => void;
  onResetToDefaults: () => void;
}

export const BancoFichasSection: React.FC<BancoFichasSectionProps> = ({
  fichas,
  onOpenCreate,
  onViewDetail,
  onEdit,
  onDuplicate,
  onDelete,
  onResetToDefaults,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterModality, setFilterModality] = useState<string>('all');
  const [filterLocalidad, setFilterLocalidad] = useState<string>('all');
  const [filterPlatform, setFilterPlatform] = useState<string>('all');

  const filteredFichas = useMemo(() => {
    return fichas.filter((f) => {
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = f.title.toLowerCase().includes(q);
        const matchesCompany = f.company.toLowerCase().includes(q);
        const matchesDesc = f.description.toLowerCase().includes(q);
        const matchesReq = f.requirements.toLowerCase().includes(q);
        const matchesCno = f.cnoCode?.toLowerCase().includes(q);
        if (!matchesTitle && !matchesCompany && !matchesDesc && !matchesReq && !matchesCno) {
          return false;
        }
      }

      // Type filter
      if (filterType !== 'all' && f.type !== filterType) {
        return false;
      }

      // Modality filter
      if (filterModality !== 'all' && f.modality !== filterModality) {
        return false;
      }

      // Localidad filter
      if (filterLocalidad !== 'all') {
        if (!f.location.toLowerCase().includes(filterLocalidad.toLowerCase()) && f.localityBogota !== filterLocalidad) {
          return false;
        }
      }

      // Platform filter
      if (filterPlatform !== 'all' && f.targetPlatform !== filterPlatform) {
        return false;
      }

      return true;
    });
  }, [fichas, searchQuery, filterType, filterModality, filterLocalidad, filterPlatform]);

  const clearFilters = () => {
    setSearchQuery('');
    setFilterType('all');
    setFilterModality('all');
    setFilterLocalidad('all');
    setFilterPlatform('all');
  };

  const hasActiveFilters = searchQuery !== '' || filterType !== 'all' || filterModality !== 'all' || filterLocalidad !== 'all' || filterPlatform !== 'all';

  return (
    <div className="space-y-8">
      {/* Editorial Header */}
      <div className="bg-[#FAF9F6] p-6 sm:p-8 border border-black/15">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b-2 border-[#1A1A1A] pb-4 gap-3">
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-60 font-sans block">
              Catálogo de Expedientes Laborales • Bogotá & Colombia
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif italic text-[#1A1A1A] mt-0.5">
              Banco de Fichas Técnicas
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-stone-600">
              Registros: <strong>{filteredFichas.length}</strong> de {fichas.length}
            </span>
            <button
              onClick={onOpenCreate}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1A1A1A] hover:bg-black text-[#FAF9F6] text-xs font-bold uppercase tracking-wider transition-all active:scale-95 shadow-xs"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Publicar Ficha</span>
            </button>
          </div>
        </div>

        {/* Filter Controls - Editorial Style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mt-6">
          {/* Search input */}
          <div className="lg:col-span-2 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por cargo, empresa, código CNO..."
              className="w-full text-xs sm:text-sm bg-white border border-black/20 px-3 py-2 pl-9 text-[#1A1A1A] placeholder-stone-400 focus:outline-none focus:border-[#1A1A1A] transition-all font-sans"
            />
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
          </div>

          {/* Filter Type */}
          <div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full text-xs sm:text-sm bg-white border border-black/20 px-3 py-2 text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] font-sans"
            >
              <option value="all">Todos los Tipos</option>
              <option value="vacante">💼 Vacantes Laborales</option>
              <option value="candidato">👤 Perfiles de Candidatos</option>
            </select>
          </div>

          {/* Filter Modality */}
          <div>
            <select
              value={filterModality}
              onChange={(e) => setFilterModality(e.target.value)}
              className="w-full text-xs sm:text-sm bg-white border border-black/20 px-3 py-2 text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] font-sans"
            >
              <option value="all">Todas las Modalidades</option>
              <option value="Presencial">📍 Presencial</option>
              <option value="Híbrido">🏢 Híbrido</option>
              <option value="Remoto (Colombia)">🌐 Remoto Colombia</option>
            </select>
          </div>

          {/* Filter Platform */}
          <div>
            <select
              value={filterPlatform}
              onChange={(e) => setFilterPlatform(e.target.value)}
              className="w-full text-xs sm:text-sm bg-white border border-black/20 px-3 py-2 text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] font-sans"
            >
              <option value="all">Todas las Plataformas</option>
              <option value="Bogotá Trabaja">Bogotá Trabaja</option>
              <option value="SPE">SPE Oficial</option>
              <option value="LinkedIn">LinkedIn</option>
            </select>
          </div>
        </div>

        {/* Active Filters Clear */}
        {hasActiveFilters && (
          <div className="flex items-center justify-between pt-3 mt-3 border-t border-black/10 text-xs text-stone-600 font-mono">
            <span>Filtros aplicados</span>
            <button
              onClick={clearFilters}
              className="text-[#1A1A1A] hover:underline font-bold flex items-center gap-1 font-sans"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restablecer filtros
            </button>
          </div>
        )}
      </div>

      {/* Grid of Fichas */}
      {filteredFichas.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFichas.map((ficha) => (
            <FichaCard
              key={ficha.id}
              ficha={ficha}
              onViewDetail={onViewDetail}
              onEdit={onEdit}
              onDuplicate={onDuplicate}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-[#FAF9F6] p-12 border border-black/15 text-center max-w-md mx-auto">
          <div className="w-12 h-12 border border-black/20 flex items-center justify-center mx-auto mb-3 text-[#1A1A1A]">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-serif italic font-bold text-[#1A1A1A]">No se encontraron fichas</h3>
          <p className="text-xs text-stone-600 mt-1 leading-relaxed font-sans">
            {hasActiveFilters
              ? 'Intenta restablecer los filtros de búsqueda para ver más expedientes.'
              : 'Comienza creando tu primera ficha técnica estandarizada.'}
          </p>

          <div className="mt-5 flex items-center justify-center gap-2">
            {hasActiveFilters ? (
              <button
                onClick={clearFilters}
                className="px-4 py-2 border border-[#1A1A1A] bg-white text-[#1A1A1A] text-xs font-bold uppercase tracking-wider hover:bg-stone-100 transition-colors"
              >
                Limpiar Filtros
              </button>
            ) : (
              <button
                onClick={onOpenCreate}
                className="px-4 py-2 bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-wider hover:bg-black transition-colors"
              >
                Crear Primera Ficha
              </button>
            )}
          </div>
        </div>
      )}

      {/* Persistence Bar */}
      <div className="flex items-center justify-between text-xs text-stone-500 font-mono px-2 pt-2 border-t border-black/10">
        <span>Almacenamiento local persistente habilitado.</span>
        <button
          onClick={onResetToDefaults}
          className="text-stone-500 hover:text-[#1A1A1A] underline"
        >
          Restaurar Fichas de Ejemplo Iniciales
        </button>
      </div>
    </div>
  );
};
