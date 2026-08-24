import React from 'react';
import { 
  Compass, 
  ExternalLink, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  MessageSquare, 
  Zap, 
  FileText, 
  Users, 
  AlertTriangle,
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface EstrategiaGuiaProps {
  onOpenCreateFicha: () => void;
}

export const EstrategiaGuia: React.FC<EstrategiaGuiaProps> = ({ onOpenCreateFicha }) => {
  return (
    <div className="space-y-12">
      {/* Editorial Header Banner */}
      <div className="bg-[#FAF9F6] border border-black/15 p-6 sm:p-10">
        <div className="border-b-2 border-[#1A1A1A] pb-4">
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-60 font-sans block">
            Manual de Operaciones • Mercado Laboral Colombiano
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif italic text-[#1A1A1A] mt-0.5">
            Estrategia de Postulación 24h & Estandarización
          </h2>
          <p className="mt-2 text-stone-700 text-sm sm:text-base leading-relaxed font-sans max-w-3xl">
            Protocolos de inserción y optimización para el <strong>Servicio Público de Empleo (SPE)</strong>, <strong>Bogotá Trabaja</strong> y la estrategia de velocidad en <strong>LinkedIn</strong>.
          </p>
        </div>
      </div>

      {/* 3 Core Strategies Breakdown - Editorial Broadsheet Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Strategy 1: SPE */}
        <div className="bg-white p-6 border border-black/15 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-baseline justify-between border-b border-black/10 pb-3 mb-4">
              <span className="text-4xl font-serif italic opacity-30 text-[#1A1A1A]">01</span>
              <span className="bg-[#1A1A1A] text-white text-[9px] px-2 py-0.5 uppercase tracking-widest font-bold font-sans">
                Portal Oficial
              </span>
            </div>

            <h3 className="text-xl font-serif italic font-bold text-[#1A1A1A]">
              Servicio Público de Empleo (SPE)
            </h3>
            <span className="text-xs font-mono text-stone-500 block mt-0.5">
              serviciodeempleo.gov.co
            </span>

            <p className="text-xs text-stone-700 mt-3 leading-relaxed font-sans">
              Plataforma oficial del Gobierno Nacional con empresas verificadas. Aquí se publican convocatorias de <strong>"Talento Capital"</strong> y Cajas de Compensación Familiar.
            </p>

            <div className="mt-4 pt-4 border-t border-black/10 space-y-2 font-sans">
              <p className="text-[10px] font-bold uppercase tracking-wider text-stone-500">Puntos Clave:</p>
              <div className="flex items-start gap-2 text-xs text-stone-800">
                <CheckCircle2 className="w-3.5 h-3.5 text-stone-900 shrink-0 mt-0.5" />
                <span>Hoja de vida completa al 100% en el sistema SISE.</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-stone-800">
                <CheckCircle2 className="w-3.5 h-3.5 text-stone-900 shrink-0 mt-0.5" />
                <span>Asociación obligatoria de códigos CNO SENA.</span>
              </div>
            </div>
          </div>

          <a
            href="https://www.serviciodeempleo.gov.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 w-full flex items-center justify-between px-4 py-2.5 bg-[#1A1A1A] hover:bg-black text-white text-xs font-bold uppercase tracking-wider transition-colors font-sans"
          >
            <span>Abrir Portal SPE</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Strategy 2: Bogotá Trabaja */}
        <div className="bg-white p-6 border border-black/15 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-baseline justify-between border-b border-black/10 pb-3 mb-4">
              <span className="text-4xl font-serif italic opacity-30 text-[#1A1A1A]">02</span>
              <span className="bg-[#E63946] text-white text-[9px] px-2 py-0.5 uppercase tracking-widest font-bold font-sans">
                Agencia Distrital
              </span>
            </div>

            <h3 className="text-xl font-serif italic font-bold text-[#1A1A1A]">
              Bogotá Trabaja
            </h3>
            <span className="text-xs font-mono text-stone-500 block mt-0.5">
              bogotatrabaja.gov.co
            </span>

            <p className="text-xs text-stone-700 mt-3 leading-relaxed font-sans">
              La fuente número uno para residentes en la capital. Ofrece vacantes semanales, ferias presenciales, unidades móviles y canal de WhatsApp (<strong>"Empleo en Bogotá"</strong>).
            </p>

            <div className="mt-4 pt-4 border-t border-black/10 space-y-2 font-sans">
              <p className="text-[10px] font-bold uppercase tracking-wider text-stone-500">Puntos Clave:</p>
              <div className="flex items-start gap-2 text-xs text-stone-800">
                <CheckCircle2 className="w-3.5 h-3.5 text-stone-900 shrink-0 mt-0.5" />
                <span>Revisión de ofertas los martes y jueves a primera hora.</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-stone-800">
                <CheckCircle2 className="w-3.5 h-3.5 text-stone-900 shrink-0 mt-0.5" />
                <span>Asistencia a microrruedas presenciales con cédula original.</span>
              </div>
            </div>
          </div>

          <a
            href="https://bogotatrabaja.gov.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 w-full flex items-center justify-between px-4 py-2.5 bg-[#1A1A1A] hover:bg-black text-white text-xs font-bold uppercase tracking-wider transition-colors font-sans"
          >
            <span>Ir a Bogotá Trabaja</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Strategy 3: LinkedIn 24h */}
        <div className="bg-white p-6 border border-black/15 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-baseline justify-between border-b border-black/10 pb-3 mb-4">
              <span className="text-4xl font-serif italic opacity-30 text-[#1A1A1A]">03</span>
              <span className="bg-[#0077B5] text-white text-[9px] px-2 py-0.5 uppercase tracking-widest font-bold font-sans">
                Filtros 24 Horas
              </span>
            </div>

            <h3 className="text-xl font-serif italic font-bold text-[#1A1A1A]">
              LinkedIn Estratégico
            </h3>
            <span className="text-xs font-mono text-stone-500 block mt-0.5">
              Estrategia de Menor Competencia
            </span>

            <p className="text-xs text-stone-700 mt-3 leading-relaxed font-sans">
              Filtro estricto: <strong>"Publicado en las últimas 24 horas"</strong> + <strong>"Colombia"</strong>. Aplica rápido antes de que la vacante alcance las 100 solicitudes en ATS.
            </p>

            <div className="mt-4 pt-4 border-t border-black/10 space-y-2 font-sans">
              <p className="text-[10px] font-bold uppercase tracking-wider text-stone-500">Puntos Clave:</p>
              <div className="flex items-start gap-2 text-xs text-stone-800">
                <CheckCircle2 className="w-3.5 h-3.5 text-stone-900 shrink-0 mt-0.5" />
                <span>Configuración de alerta inmediata vía correo.</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-stone-800">
                <CheckCircle2 className="w-3.5 h-3.5 text-stone-900 shrink-0 mt-0.5" />
                <span>Mensaje directo y personalizado al reclutador.</span>
              </div>
            </div>
          </div>

          <a
            href="https://www.linkedin.com/jobs/search/?f_TPR=r86400&geoId=100876405&location=Colombia"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 w-full flex items-center justify-between px-4 py-2.5 bg-[#0077B5] hover:bg-[#006097] text-white text-xs font-bold uppercase tracking-wider transition-colors font-sans"
          >
            <span>Búsqueda LinkedIn 24h</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Guide: Redacción de Fichas Técnicas */}
      <div className="bg-[#FAF9F6] p-6 sm:p-8 border border-black/15 space-y-6">
        <div className="border-b border-black/10 pb-4">
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-60 font-sans block">
            Estandarización de Documentos
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif italic text-[#1A1A1A] mt-0.5">
            Estructura de una Ficha Técnica de Empleo
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-white border border-black/15">
            <h4 className="font-bold text-[#1A1A1A] text-sm uppercase tracking-wider font-sans">
              1. Clasificación CNO (SENA / SPE)
            </h4>
            <p className="text-xs text-stone-700 mt-1.5 leading-relaxed font-sans">
              En Colombia, el Servicio Público de Empleo exige normalizar las vacantes mediante la Clasificación Nacional de Ocupaciones para el cruce algorítmico automatizado.
            </p>
          </div>

          <div className="p-4 bg-white border border-black/15">
            <h4 className="font-bold text-[#1A1A1A] text-sm uppercase tracking-wider font-sans">
              2. Transparencia Salarial y Prestaciones
            </h4>
            <p className="text-xs text-stone-700 mt-1.5 leading-relaxed font-sans">
              Las vacantes con rangos salariales explícitos reciben hasta un 40% más de postulaciones calificadas. Especifica si incluye auxilio de transporte o bonificaciones.
            </p>
          </div>

          <div className="p-4 bg-white border border-black/15">
            <h4 className="font-bold text-[#1A1A1A] text-sm uppercase tracking-wider font-sans">
              3. Formatos Adaptados a Redes (WhatsApp & LinkedIn)
            </h4>
            <p className="text-xs text-stone-700 mt-1.5 leading-relaxed font-sans">
              Utiliza la exportación de la app para obtener textos formateados con negritas y viñetas listos para circular en canales masivos de empleo en Bogotá.
            </p>
          </div>

          <div className="p-4 bg-white border border-black/15">
            <h4 className="font-bold text-[#1A1A1A] text-sm uppercase tracking-wider font-sans">
              4. Canal Directo sin Intermediarios
            </h4>
            <p className="text-xs text-stone-700 mt-1.5 leading-relaxed font-sans">
              Provee un enlace directo (portal oficial o correo corporativo) para evitar fugas de candidatos o intermediarios no autorizados.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-3 font-sans">
          <p className="text-xs text-stone-600">
            ¿Deseas publicar o actualizar una ficha técnica en el banco de datos?
          </p>
          <button
            onClick={onOpenCreateFicha}
            className="px-5 py-2.5 bg-[#1A1A1A] hover:bg-black text-white text-xs font-bold uppercase tracking-wider transition-all active:scale-95 flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Publicar Ficha Ahora</span>
          </button>
        </div>
      </div>
    </div>
  );
};
