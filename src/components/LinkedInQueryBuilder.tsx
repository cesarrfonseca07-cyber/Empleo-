import React, { useState } from 'react';
import { ExternalLink, Search, Sparkles, Filter, Clock, CheckCircle2, Copy, Check } from 'lucide-react';

export const LinkedInQueryBuilder: React.FC = () => {
  const [cargo, setCargo] = useState('Desarrollador Web');
  const [ubicacion, setUbicacion] = useState('Bogota, Colombia');
  const [timeFilter, setTimeFilter] = useState('r86400'); // 24h
  const [under10Applicants, setUnder10Applicants] = useState(true);
  const [modality, setModality] = useState<'all' | '1' | '2' | '3'>('all'); // 1: Presencial, 2: Remoto, 3: Híbrido
  const [copied, setCopied] = useState(false);

  // Generate dynamic LinkedIn URL
  const buildLinkedInUrl = () => {
    const params = new URLSearchParams();
    if (cargo.trim()) params.append('keywords', cargo.trim());
    if (ubicacion.trim()) params.append('location', ubicacion.trim());
    
    // Time filter: r86400 = past 24h, r604800 = past week, r2592000 = past month
    if (timeFilter) params.append('f_TPR', timeFilter);

    // Under 10 applicants
    if (under10Applicants) params.append('f_EA', 'true');

    // Modality: 1: On-site, 2: Remote, 3: Hybrid
    if (modality !== 'all') params.append('f_WT', modality);

    return `https://www.linkedin.com/jobs/search/?${params.toString()}`;
  };

  const currentUrl = buildLinkedInUrl();

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const quickRoles = [
    'Desarrollador Full Stack',
    'Auxiliar Contable',
    'Asesor Comercial Bilingüe',
    'Analista de Datos',
    'Especialista de Selección',
    'Coordinador Logístico',
    'Ingeniero de Sistemas',
    'Community Manager'
  ];

  return (
    <div className="bg-[#1A1A1A] text-[#FAF9F6] border-2 border-[#1A1A1A] p-6 sm:p-8 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-baseline justify-between border-b border-white/20 pb-4 mb-6 gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-[#0077B5] text-white text-[9px] px-2 py-0.5 uppercase tracking-widest font-bold font-sans">
              Algoritmo de Filtrado 24h
            </span>
            <span className="text-[10px] font-mono text-amber-300">
              Estrategia de Menor Competencia (ATS)
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-serif italic text-white">
            Generador de Búsqueda Rápida LinkedIn
          </h3>
        </div>
        <div className="text-xs text-stone-300 font-mono">
          Filtro Estricto: <span className="text-emerald-400">f_TPR=r86400</span>
        </div>
      </div>

      {/* Form Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Cargo */}
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-[0.15em] text-stone-300 mb-1.5 font-sans">
            Cargo Objetivo / Especialidad
          </label>
          <div className="relative">
            <input
              type="text"
              value={cargo}
              onChange={(e) => setCargo(e.target.value)}
              placeholder="Ej. Contador, Desarrollador, Bilingüe..."
              className="w-full bg-[#262626] border border-white/20 px-3.5 py-2 text-sm text-white placeholder-stone-400 focus:outline-none focus:border-white transition-all font-sans"
            />
            <Search className="w-4 h-4 text-stone-400 absolute right-3 top-2.5" />
          </div>
        </div>

        {/* Ubicación */}
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-[0.15em] text-stone-300 mb-1.5 font-sans">
            Ubicación en Colombia
          </label>
          <select
            value={ubicacion}
            onChange={(e) => setUbicacion(e.target.value)}
            className="w-full bg-[#262626] border border-white/20 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-white transition-all font-sans"
          >
            <option value="Bogota, Colombia">Bogotá D.C., Colombia</option>
            <option value="Colombia">Toda Colombia</option>
            <option value="Medellin, Antioquia, Colombia">Medellín, Antioquia</option>
            <option value="Cali, Valle del Cauca, Colombia">Cali, Valle del Cauca</option>
            <option value="Barranquilla, Atlantico, Colombia">Barranquilla, Atlántico</option>
            <option value="Bucaramanga, Santander, Colombia">Bucaramanga, Santander</option>
          </select>
        </div>

        {/* Temporalidad */}
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-[0.15em] text-stone-300 mb-1.5 font-sans">
            Antigüedad de Publicación
          </label>
          <select
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
            className="w-full bg-[#262626] border border-white/20 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-white transition-all font-sans"
          >
            <option value="r86400">⚡ Últimas 24 horas (Recomendado)</option>
            <option value="r604800">📅 Última semana</option>
            <option value="r2592000">🗓️ Último mes</option>
            <option value="">Cualquier fecha</option>
          </select>
        </div>

        {/* Modalidad */}
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-[0.15em] text-stone-300 mb-1.5 font-sans">
            Modalidad Laboral
          </label>
          <select
            value={modality}
            onChange={(e) => setModality(e.target.value as any)}
            className="w-full bg-[#262626] border border-white/20 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-white transition-all font-sans"
          >
            <option value="all">Todas las modalidades</option>
            <option value="2">🌐 100% Remoto</option>
            <option value="3">🏢 Híbrido</option>
            <option value="1">📍 Presencial</option>
          </select>
        </div>
      </div>

      {/* Quick Roles Pills */}
      <div className="mt-4 flex items-center gap-2 flex-wrap text-xs">
        <span className="text-stone-400 font-mono text-[11px]">Sugerencias:</span>
        {quickRoles.map((role) => (
          <button
            key={role}
            onClick={() => setCargo(role)}
            className={`px-2.5 py-0.5 border text-xs transition-all font-sans ${
              cargo === role
                ? 'bg-white text-[#1A1A1A] font-bold border-white'
                : 'bg-transparent border-white/20 text-stone-300 hover:border-white hover:text-white'
            }`}
          >
            {role}
          </button>
        ))}
      </div>

      {/* Under 10 Applicants */}
      <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-4 text-xs font-sans">
        <label className="flex items-center gap-2 cursor-pointer text-stone-300 hover:text-white select-none">
          <input
            type="checkbox"
            checked={under10Applicants}
            onChange={(e) => setUnder10Applicants(e.target.checked)}
            className="w-4 h-4 rounded-none accent-[#0077B5] bg-[#262626] border border-white/30"
          />
          <span>Activar filtro de <strong>menos de 10 solicitantes</strong> (f_EA=true)</span>
        </label>
      </div>

      {/* Action Bar */}
      <div className="mt-6 bg-[#262626] border border-white/15 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="w-full overflow-hidden text-left font-mono text-xs">
          <span className="text-[10px] text-stone-400 uppercase tracking-wider block font-sans font-bold">
            Cadena URL Generada:
          </span>
          <p className="text-stone-200 truncate mt-0.5">
            {currentUrl}
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto shrink-0">
          <button
            onClick={handleCopyUrl}
            className="flex items-center justify-center gap-1.5 px-3.5 py-2 bg-transparent hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider border border-white/30 transition-all w-full sm:w-auto"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>¡Copiado!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copiar Enlace</span>
              </>
            )}
          </button>

          <a
            href={currentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-5 py-2 bg-[#0077B5] hover:bg-[#006097] text-white text-xs font-bold uppercase tracking-wider transition-all active:scale-95 w-full sm:w-auto"
          >
            <span>Buscar en LinkedIn</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
