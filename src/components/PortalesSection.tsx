import React from 'react';
import { PORTALES_PRINCIPALES } from '../data/portalesData';
import { LinkedInQueryBuilder } from './LinkedInQueryBuilder';
import { 
  Building2, 
  ExternalLink, 
  CheckCircle2, 
  ShieldCheck, 
  MapPin, 
  MessageSquare, 
  Sparkles, 
  AlertCircle,
  FileSpreadsheet,
  Users,
  Compass,
  ArrowRight,
  PlusCircle,
  Clock
} from 'lucide-react';

interface PortalesSectionProps {
  onOpenCreateFicha: () => void;
  onSelectFichaTab: () => void;
}

export const PortalesSection: React.FC<PortalesSectionProps> = ({
  onOpenCreateFicha,
  onSelectFichaTab
}) => {
  return (
    <div className="space-y-12">
      {/* Editorial Main Broadsheet Section (Reflecting Design Theme) */}
      <div className="bg-[#FAF9F6] text-[#1A1A1A] border border-black/15 p-6 sm:p-10 shadow-xs">
        {/* Editorial Top Headline Bar */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-baseline border-b-2 border-[#1A1A1A] pb-4 mb-8 gap-3">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-60 font-sans">
              Guía de Recursos de Empleabilidad • Edición 2024
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif italic tracking-tighter text-[#1A1A1A] mt-0.5">
              Ficha de Empleabilidad
            </h1>
          </div>
          <div className="text-left sm:text-right">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-60 block font-sans">
              Localización Oficial
            </span>
            <span className="text-base sm:text-lg font-medium font-sans">
              Bogotá, Colombia
            </span>
          </div>
        </div>

        {/* 12-Column Editorial Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Main 8-Column Articles */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Section 01: SPE */}
            <section className="group">
              <div className="flex items-start gap-4">
                <span className="text-4xl sm:text-5xl font-serif italic opacity-30 select-none text-[#1A1A1A] shrink-0">
                  01
                </span>
                <div className="flex-1 border-b border-black/10 pb-6">
                  <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                    <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight font-sans text-[#1A1A1A]">
                      Servicio Público de Empleo (SPE)
                    </h2>
                    <span className="bg-[#1A1A1A] text-[#FAF9F6] text-[9px] px-2 py-1 uppercase tracking-widest font-bold">
                      Plataforma Oficial
                    </span>
                  </div>

                  <p className="text-sm text-stone-800 leading-relaxed max-w-2xl font-sans">
                    Plataforma gubernamental con procesos de verificación rigurosos. Es el portal principal para vacantes exclusivas de convenios como <span className="font-bold italic font-serif text-[#1A1A1A]">'Talento Capital'</span> y Cajas de Compensación (Compensar, Cafam, Colsubsidio). Ideal para postulaciones seguras y empresas validadas por el estado.
                  </p>

                  <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] border border-black/20 px-2 py-0.5 rounded-full italic font-serif text-[#1A1A1A]">
                        serviciodeempleo.gov.co
                      </span>
                      <span className="text-[10px] text-stone-500 font-mono">
                        Registro SISE • Verificación 100%
                      </span>
                    </div>

                    <a
                      href="https://www.serviciodeempleo.gov.co/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1A1A1A] hover:underline"
                    >
                      <span>Abrir Portal SPE</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 02: Bogotá Trabaja */}
            <section className="group">
              <div className="flex items-start gap-4">
                <span className="text-4xl sm:text-5xl font-serif italic opacity-30 select-none text-[#1A1A1A] shrink-0">
                  02
                </span>
                <div className="flex-1 border-b border-black/10 pb-6">
                  <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                    <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight font-sans text-[#1A1A1A]">
                      Bogotá Trabaja
                    </h2>
                    <span className="bg-[#E63946] text-white text-[9px] px-2 py-1 uppercase tracking-widest font-bold">
                      Agencia Distrital
                    </span>
                  </div>

                  <p className="text-sm text-stone-800 leading-relaxed max-w-2xl font-sans">
                    La fuente número uno para residentes en la capital. Acceso a vacantes territoriales en las 20 localidades, ferias presenciales, unidades móviles y canal exclusivo de WhatsApp para notificaciones en tiempo real de nuevas convocatorias.
                  </p>

                  <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-[10px] font-mono">
                      <span className="opacity-60">Canal WhatsApp:</span>
                      <span className="underline font-bold text-stone-900">Empleo en Bogotá</span>
                      <span className="text-stone-400">• bogotatrabaja.gov.co</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <a
                        href="https://chat.whatsapp.com/invite"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:underline"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Canal WhatsApp</span>
                      </a>

                      <a
                        href="https://bogotatrabaja.gov.co/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1A1A1A] hover:underline"
                      >
                        <span>Ir a Bogotá Trabaja</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 03: LinkedIn Estratégico */}
            <section className="group">
              <div className="flex items-start gap-4">
                <span className="text-4xl sm:text-5xl font-serif italic opacity-30 select-none text-[#1A1A1A] shrink-0">
                  03
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                    <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight font-sans text-[#1A1A1A]">
                      LinkedIn Estratégico (24 Horas)
                    </h2>
                    <span className="bg-[#0077B5] text-white text-[9px] px-2 py-1 uppercase tracking-widest font-bold">
                      Filtros Avanzados
                    </span>
                  </div>

                  <p className="text-sm text-stone-800 leading-relaxed max-w-2xl font-sans">
                    No basta con estar registrado. El éxito depende de la velocidad: aplica solo a vacantes publicadas en las <span className="font-bold">últimas 24 horas</span>. Si el contador supera las 100 postulaciones, el ATS reduce las probabilidades de revisión manual.
                  </p>

                  <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] border border-black/20 px-2 py-0.5 rounded-full italic font-serif text-[#1A1A1A]">
                        Filtro Temporal: f_TPR=r86400
                      </span>
                      <span className="text-[10px] text-stone-500 font-mono">
                        Menos de 10 solicitantes
                      </span>
                    </div>

                    <a
                      href="#generador-linkedin"
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#0077B5] hover:underline"
                    >
                      <span>Configurar Búsqueda Rápida</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar 4-Column Editorial Block */}
          <div className="lg:col-span-4 lg:border-l border-black/10 lg:pl-8 flex flex-col justify-between space-y-6">
            {/* Protocolo de Acción Dark Card */}
            <div className="bg-[#1A1A1A] text-[#FAF9F6] p-6 shadow-md border border-[#1A1A1A]">
              <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold mb-4 text-[#FAF9F6]/70 font-sans">
                Protocolo de Acción Rápida
              </h3>
              <ul className="space-y-4 text-xs font-sans">
                <li className="border-b border-white/20 pb-2.5">
                  <span className="block font-bold mb-1 uppercase tracking-wider text-white text-[11px]">
                    Paso 1: SPE SISE
                  </span>
                  <p className="text-white/80">
                    Registro completo al 100% de la hoja de vida en el Servicio de Empleo y asociación a códigos CNO.
                  </p>
                </li>
                <li className="border-b border-white/20 pb-2.5">
                  <span className="block font-bold mb-1 uppercase tracking-wider text-white text-[11px]">
                    Paso 2: Bogotá Trabaja
                  </span>
                  <p className="text-white/80">
                    Activación de alertas territoriales y revisión de convocatorias distritales los martes y jueves.
                  </p>
                </li>
                <li className="pb-1">
                  <span className="block font-bold mb-1 uppercase tracking-wider text-white text-[11px]">
                    Paso 3: LinkedIn 24 Horas
                  </span>
                  <p className="text-white/80">
                    Barrido diario a las 8:00 AM y 2:00 PM con filtro de ofertas publicadas en las últimas 24h.
                  </p>
                </li>
              </ul>

              <div className="mt-5 pt-4 border-t border-white/20">
                <button
                  onClick={onOpenCreateFicha}
                  className="w-full py-2 px-3 bg-[#FAF9F6] hover:bg-white text-[#1A1A1A] text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Publicar Ficha Técnica</span>
                </button>
              </div>
            </div>

            {/* Internal Metadata Stamp */}
            <div className="pt-4">
              <div className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-40 font-mono mb-2">
                DOCUMENTO DE TRABAJO INTERNO
              </div>
              <div className="w-full h-px bg-black/20 my-2"></div>
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-stone-600 font-mono">
                <span>Expediente: 4092-BT</span>
                <button
                  onClick={onSelectFichaTab}
                  className="text-[#1A1A1A] underline hover:opacity-70"
                >
                  Explorar Banco ({3} Fichas)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced LinkedIn Generator Module */}
      <div id="generador-linkedin">
        <LinkedInQueryBuilder />
      </div>

      {/* Cajas de Compensación & Distrital Grid (Editorial Cards) */}
      <div className="bg-[#FAF9F6] border border-black/15 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-black/10 pb-3 mb-6 gap-2">
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-60 block font-sans">
              Red Prestadora de Servicios
            </span>
            <h3 className="text-xl sm:text-2xl font-serif italic text-[#1A1A1A]">
              Agencias de Empleo & Cajas de Compensación
            </h3>
          </div>
          <span className="text-xs text-stone-500 font-mono">
            Vigilado por MinTrabajo & SPE
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-white border border-black/10 flex flex-col justify-between">
            <div>
              <span className="bg-[#1A1A1A] text-white text-[9px] px-1.5 py-0.5 uppercase tracking-widest font-bold">
                Programa Distrital
              </span>
              <h4 className="font-bold text-[#1A1A1A] text-sm mt-2 font-sans">Talento Capital</h4>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                Vacantes exclusivas financiadas por la Alcaldía Mayor de Bogotá con subsidios e incentivos de contratación.
              </p>
            </div>
            <a
              href="https://bogotatrabaja.gov.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 pt-3 border-t border-black/10 inline-flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#1A1A1A] hover:underline"
            >
              <span>Convocatorias</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="p-4 bg-white border border-black/10 flex flex-col justify-between">
            <div>
              <span className="bg-stone-800 text-white text-[9px] px-1.5 py-0.5 uppercase tracking-widest font-bold">
                Caja de Compensación
              </span>
              <h4 className="font-bold text-[#1A1A1A] text-sm mt-2 font-sans">Compensar Empleo</h4>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                Capacitaciones gratuitas, subsidio al desempleo (FOSFEC) y microrruedas en sedes Calle 26, Suba y Kennedy.
              </p>
            </div>
            <a
              href="https://jobs.compensar.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 pt-3 border-t border-black/10 inline-flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#1A1A1A] hover:underline"
            >
              <span>Portal Compensar</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="p-4 bg-white border border-black/10 flex flex-col justify-between">
            <div>
              <span className="bg-stone-800 text-white text-[9px] px-1.5 py-0.5 uppercase tracking-widest font-bold">
                Caja de Compensación
              </span>
              <h4 className="font-bold text-[#1A1A1A] text-sm mt-2 font-sans">Colsubsidio Empleo</h4>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                Orientación ocupacional, simulación de entrevistas y articulación con empresas en Bogotá y Cundinamarca.
              </p>
            </div>
            <a
              href="https://www.colsubsidio.com/personas/empleo"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 pt-3 border-t border-black/10 inline-flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#1A1A1A] hover:underline"
            >
              <span>Portal Colsubsidio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="p-4 bg-white border border-black/10 flex flex-col justify-between">
            <div>
              <span className="bg-stone-800 text-white text-[9px] px-1.5 py-0.5 uppercase tracking-widest font-bold">
                Caja de Compensación
              </span>
              <h4 className="font-bold text-[#1A1A1A] text-sm mt-2 font-sans">Cafam Empleo</h4>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                Rutas de empleabilidad, intermediación laboral directa y certificación de competencias laborales SENA.
              </p>
            </div>
            <a
              href="https://www.cafam.com.co/agencia-de-empleo"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 pt-3 border-t border-black/10 inline-flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#1A1A1A] hover:underline"
            >
              <span>Portal Cafam</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
