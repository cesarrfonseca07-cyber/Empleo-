import React, { useState } from 'react';
import { Ficha } from '../types';
import { 
  X, 
  Printer, 
  Copy, 
  Check, 
  Share2, 
  Sparkles, 
  Building2, 
  MapPin, 
  DollarSign, 
  Briefcase, 
  GraduationCap, 
  Clock, 
  ExternalLink,
  MessageSquare,
  FileText,
  ShieldCheck,
  Loader2,
  Tag,
  Edit3
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface FichaDetailModalProps {
  ficha: Ficha | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateFicha: (updated: Ficha) => void;
  onEdit: (ficha: Ficha) => void;
}

export const FichaDetailModal: React.FC<FichaDetailModalProps> = ({
  ficha,
  isOpen,
  onClose,
  onUpdateFicha,
  onEdit,
}) => {
  const [activeView, setActiveView] = useState<'tecnica' | 'whatsapp' | 'linkedin' | 'ai'>('tecnica');
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);

  if (!isOpen || !ficha) return null;

  // Generate formats dynamically if not already saved
  const whatsAppText = ficha.whatsAppFormatted || `📌 *${ficha.type === 'vacante' ? 'OFERTA LABORAL DISPONIBLE' : 'PERFIL PROFESIONAL DISPONIBLE'}*\n\n` +
    `💼 *Cargo:* ${ficha.title}\n` +
    `🏢 *Empresa:* ${ficha.company}\n` +
    `📍 *Ubicación:* ${ficha.location}\n` +
    `🌐 *Modalidad:* ${ficha.modality}\n` +
    `📝 *Contrato:* ${ficha.contractType}\n` +
    `💰 *Salario:* ${ficha.salary}\n` +
    `🎓 *Nivel:* ${ficha.educationLevel}\n` +
    `⏳ *Experiencia:* ${ficha.experience}\n\n` +
    `📋 *Descripción & Requisitos:*\n${ficha.requirements}\n\n` +
    `👉 *Postulación / Contacto:* ${ficha.contactUrl}\n\n` +
    `_Publicado vía EmpleoCol • Red SPE / Bogotá Trabaja_`;

  const linkedInText = ficha.linkedInFormatted || `🚀 ¡${ficha.type === 'vacante' ? 'ESTAMOS CONTRATANDO EN COLOMBIA' : 'DISPONIBILIDAD PARA NUEVAS OPORTUNIDADES'}! 🚀\n\n` +
    `Posición: *${ficha.title}*\n` +
    `Empresa / Entorno: ${ficha.company}\n` +
    `Ubicación: ${ficha.location} (${ficha.modality})\n\n` +
    `🔹 Contrato: ${ficha.contractType}\n` +
    `🔹 Rango Salarial: ${ficha.salary}\n` +
    `🔹 Formación: ${ficha.educationLevel}\n` +
    `🔹 Experiencia requerida: ${ficha.experience}\n\n` +
    `📌 Requisitos Principales:\n${ficha.requirements}\n\n` +
    `👉 Enlace de postulación directa: ${ficha.contactUrl}\n\n` +
    `#TrabajoSiHay #EmpleoBogota #VacantesColombia #SPE #BogotaTrabaja #LinkedInColombia`;

  const handleCopy = (text: string, typeName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(typeName);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleOptimizeWithAi = async () => {
    setIsOptimizing(true);
    try {
      const response = await fetch('/api/gemini/optimize-ficha', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ficha, targetPlatform: ficha.targetPlatform }),
      });
      const data = await response.json();

      const updated: Ficha = {
        ...ficha,
        optimizedSummary: data.optimizedSummary,
        atsKeywords: data.atsKeywords,
        cnoCodeSuggestion: data.cnoCodeSuggestion,
        whatsAppFormatted: data.whatsAppFormatted,
        linkedInFormatted: data.linkedInFormatted,
        speFormatted: data.speFormatted,
        improvementTips: data.improvementTips,
        updatedAt: new Date().toISOString(),
      };

      onUpdateFicha(updated);
      setActiveView('ai');

      confetti({
        particleCount: 60,
        spread: 50,
        origin: { y: 0.5 }
      });
    } catch (err) {
      console.error('Error optimizing with AI:', err);
    } finally {
      setIsOptimizing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 print:p-0 print:bg-white">
      <div className="bg-[#FAF9F6] max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border-2 border-[#1A1A1A] overflow-hidden print:max-h-none print:shadow-none print:border-none">
        {/* Header - Editorial Dark Bar */}
        <div className="px-6 py-4 bg-[#1A1A1A] text-[#FAF9F6] flex items-center justify-between print:hidden">
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-[9px] font-bold uppercase tracking-widest bg-white/20 px-2 py-0.5 font-mono">
                {ficha.type === 'vacante' ? 'EXPEDIENTE: VACANTE' : 'EXPEDIENTE: CANDIDATO'}
              </span>
              <span className="text-[10px] font-mono text-stone-400">ID: {ficha.id.slice(0, 10)}</span>
            </div>
            <h2 className="text-xl font-serif italic font-bold truncate max-w-lg text-white">{ficha.title}</h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onEdit(ficha)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white text-[#1A1A1A] text-xs font-bold uppercase tracking-wider hover:bg-stone-200 transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Editar</span>
            </button>
            <button
              onClick={onClose}
              className="text-stone-400 hover:text-white p-1 hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="bg-[#FAF9F6] border-b border-black/15 px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 print:hidden font-sans">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveView('tecnica')}
              className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                activeView === 'tecnica'
                  ? 'bg-[#1A1A1A] text-white shadow-xs'
                  : 'text-stone-700 hover:bg-black/5'
              }`}
            >
              Ficha Técnica
            </button>

            <button
              onClick={() => setActiveView('whatsapp')}
              className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                activeView === 'whatsapp'
                  ? 'bg-[#1A1A1A] text-emerald-300 shadow-xs'
                  : 'text-stone-700 hover:bg-black/5'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              WhatsApp
            </button>

            <button
              onClick={() => setActiveView('linkedin')}
              className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                activeView === 'linkedin'
                  ? 'bg-[#0077B5] text-white shadow-xs'
                  : 'text-stone-700 hover:bg-black/5'
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              LinkedIn
            </button>

            <button
              onClick={() => setActiveView('ai')}
              className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                activeView === 'ai'
                  ? 'bg-[#1A1A1A] text-amber-300 shadow-xs'
                  : 'text-stone-700 hover:bg-black/5'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Optimización IA
            </button>
          </div>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-black/20 text-[#1A1A1A] text-xs font-bold uppercase tracking-wider hover:bg-stone-100 transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Imprimir / PDF</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          {/* TAB 1: FICHA TÉCNICA OFICIAL */}
          {activeView === 'tecnica' && (
            <div className="space-y-6 print:space-y-4">
              {/* Technical Sheet Document Box */}
              <div className="p-6 bg-white border border-black/20 shadow-xs print:border-black">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between pb-4 border-b-2 border-[#1A1A1A] gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="bg-[#1A1A1A] text-white text-[9px] px-2 py-0.5 uppercase tracking-widest font-bold font-sans">
                        Ficha Técnica Oficial
                      </span>
                      <span className="text-xs text-stone-500 font-mono">
                        Destino: {ficha.targetPlatform || 'Bogotá Trabaja'}
                      </span>
                    </div>
                    <h1 className="text-3xl font-serif italic font-bold text-[#1A1A1A] mt-1">{ficha.title}</h1>
                    <p className="text-sm font-semibold text-stone-700 flex items-center gap-1.5 mt-0.5 font-sans">
                      <Building2 className="w-4 h-4 text-stone-500" />
                      {ficha.company}
                    </p>
                  </div>

                  <div className="text-left sm:text-right shrink-0">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400 block font-sans">
                      Compensación
                    </span>
                    <p className="text-xl font-serif italic font-bold text-[#1A1A1A]">{ficha.salary}</p>
                    <p className="text-xs text-stone-600 font-medium font-sans">{ficha.contractType}</p>
                  </div>
                </div>

                {/* Technical Meta Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-b border-black/10 text-xs font-sans">
                  <div>
                    <span className="text-stone-400 text-[10px] font-bold uppercase tracking-wider block">Ubicación:</span>
                    <span className="font-semibold text-[#1A1A1A]">{ficha.location}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 text-[10px] font-bold uppercase tracking-wider block">Modalidad:</span>
                    <span className="font-semibold text-[#1A1A1A]">{ficha.modality}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 text-[10px] font-bold uppercase tracking-wider block">Formación:</span>
                    <span className="font-semibold text-[#1A1A1A]">{ficha.educationLevel}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 text-[10px] font-bold uppercase tracking-wider block">Experiencia:</span>
                    <span className="font-semibold text-[#1A1A1A]">{ficha.experience}</span>
                  </div>
                </div>

                {ficha.cnoCode && (
                  <div className="py-2 px-3 bg-[#FAF9F6] border border-black/15 mt-4 flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#1A1A1A]">Código CNO SENA:</span>
                      <span className="text-stone-800">{ficha.cnoCode}</span>
                    </div>
                    <span className="text-[10px] text-stone-500 hidden sm:inline">Clasificación Nacional de Ocupaciones</span>
                  </div>
                )}
              </div>

              {/* Description & Responsibilities */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-[0.2em] font-sans">
                  {ficha.type === 'vacante' ? '01. Descripción del Puesto & Funciones' : '01. Síntesis Profesional'}
                </h3>
                <p className="text-sm text-stone-800 leading-relaxed bg-white p-4 border border-black/15 font-sans">
                  {ficha.description}
                </p>
              </div>

              {/* Requirements */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-[0.2em] font-sans">
                  02. Requisitos & Competencias Clave
                </h3>
                <div className="text-sm text-stone-800 bg-white p-4 border border-black/15 whitespace-pre-line leading-relaxed font-sans">
                  {ficha.requirements}
                </div>
              </div>

              {/* Benefits */}
              {ficha.benefits && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-[0.2em] font-sans">
                    03. Beneficios & Compensación Extralegal
                  </h3>
                  <div className="text-sm text-stone-800 bg-white p-4 border border-black/15 whitespace-pre-line leading-relaxed font-sans">
                    {ficha.benefits}
                  </div>
                </div>
              )}

              {/* Contact Callout */}
              <div className="p-4 bg-[#1A1A1A] text-[#FAF9F6] flex flex-col sm:flex-row items-center justify-between gap-4 border border-[#1A1A1A]">
                <div>
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block font-sans">
                    Canal Oficial de Postulación:
                  </span>
                  <p className="text-xs sm:text-sm font-mono font-bold text-white truncate">{ficha.contactUrl}</p>
                </div>

                <a
                  href={ficha.contactUrl.startsWith('http') ? ficha.contactUrl : `https://${ficha.contactUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white hover:bg-stone-200 text-[#1A1A1A] text-xs font-bold uppercase tracking-wider transition-colors shrink-0 font-sans inline-flex items-center gap-1.5"
                >
                  <span>Postular Ahora</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {/* TAB 2: WHATSAPP FORMAT */}
          {activeView === 'whatsapp' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-serif italic font-bold text-[#1A1A1A] flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-emerald-700" />
                    Texto Formateado para WhatsApp & Grupos
                  </h3>
                  <p className="text-xs text-stone-600 font-sans">
                    Optimizado con negritas y viñetas para el canal distrital "Empleo en Bogotá".
                  </p>
                </div>

                <button
                  onClick={() => handleCopy(whatsAppText, 'whatsapp')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1A1A1A] hover:bg-black text-white text-xs font-bold uppercase tracking-wider transition-all active:scale-95"
                >
                  {copiedType === 'whatsapp' ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>¡Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copiar WhatsApp</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-[#1A1A1A] text-emerald-300 p-6 border border-[#1A1A1A] font-mono text-xs whitespace-pre-wrap leading-relaxed shadow-inner">
                {whatsAppText}
              </div>
            </div>
          )}

          {/* TAB 3: LINKEDIN FORMAT */}
          {activeView === 'linkedin' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-serif italic font-bold text-[#1A1A1A] flex items-center gap-2">
                    <Share2 className="w-5 h-5 text-[#0077B5]" />
                    Publicación Optimizada para LinkedIn
                  </h3>
                  <p className="text-xs text-stone-600 font-sans">
                    Estructura editorial de alto impacto con hashtags clave (#TrabajoSiHay, #SPE).
                  </p>
                </div>

                <button
                  onClick={() => handleCopy(linkedInText, 'linkedin')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0077B5] hover:bg-[#006097] text-white text-xs font-bold uppercase tracking-wider transition-all active:scale-95"
                >
                  {copiedType === 'linkedin' ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>¡Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copiar Post</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-[#1A1A1A] text-blue-200 p-6 border border-[#1A1A1A] font-mono text-xs whitespace-pre-wrap leading-relaxed shadow-inner">
                {linkedInText}
              </div>
            </div>
          )}

          {/* TAB 4: IA & ATS OPTIMIZATION */}
          {activeView === 'ai' && (
            <div className="space-y-6">
              <div className="p-6 bg-white border border-black/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-600" />
                    <h3 className="text-xl font-serif italic font-bold text-[#1A1A1A]">
                      Análisis de Empleabilidad & Palabras Clave ATS
                    </h3>
                  </div>
                  <p className="text-xs text-stone-600 mt-1 max-w-xl font-sans leading-relaxed">
                    Gemini 3.7 Flash audita la ficha para maximizar la tasa de éxito en filtros ATS y portales oficiales del SPE.
                  </p>
                </div>

                <button
                  onClick={handleOptimizeWithAi}
                  disabled={isOptimizing}
                  className="px-5 py-2.5 bg-[#1A1A1A] hover:bg-black disabled:opacity-50 text-white text-xs font-bold uppercase tracking-wider shrink-0 flex items-center gap-2 transition-all"
                >
                  {isOptimizing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Auditando...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>{ficha.atsKeywords ? 'Re-analizar Ficha' : 'Optimizar Ficha con IA'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Results from AI */}
              {ficha.atsKeywords && (
                <div className="space-y-4">
                  {/* ATS Keywords */}
                  <div className="p-5 bg-white border border-black/15">
                    <h4 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-[0.2em] mb-3 font-sans flex items-center gap-1.5">
                      <Tag className="w-4 h-4 text-stone-600" />
                      Palabras Clave ATS Recomendadas:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {ficha.atsKeywords.map((kw, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 text-xs font-mono font-semibold bg-[#FAF9F6] text-[#1A1A1A] border border-black/20"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Summary */}
                  {ficha.optimizedSummary && (
                    <div className="p-5 bg-white border border-black/15">
                      <h4 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-[0.2em] mb-2 font-sans">
                        Síntesis Optimizada:
                      </h4>
                      <p className="text-xs text-stone-800 leading-relaxed font-sans">
                        {ficha.optimizedSummary}
                      </p>
                    </div>
                  )}

                  {/* Tips */}
                  {ficha.improvementTips && ficha.improvementTips.length > 0 && (
                    <div className="p-5 bg-[#FAF9F6] border-2 border-black/20">
                      <h4 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-[0.2em] mb-2 font-sans flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-emerald-700" />
                        Recomendaciones para el Mercado Colombiano:
                      </h4>
                      <ul className="text-xs text-stone-800 space-y-1.5 list-disc list-inside font-sans">
                        {ficha.improvementTips.map((tip, i) => (
                          <li key={i}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#FAF9F6] border-t border-black/15 flex items-center justify-between print:hidden">
          <p className="text-xs text-stone-500 font-mono">
            Documento homologado para <strong>SPE</strong>, <strong>Bogotá Trabaja</strong> y <strong>LinkedIn</strong>.
          </p>

          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#1A1A1A] hover:bg-black text-white text-xs font-bold uppercase tracking-wider transition-colors font-sans"
          >
            Cerrar Ficha
          </button>
        </div>
      </div>
    </div>
  );
};
