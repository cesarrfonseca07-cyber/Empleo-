import React, { useState } from 'react';
import { Ficha } from '../types';
import { 
  Building2, 
  MapPin, 
  DollarSign, 
  Briefcase, 
  GraduationCap, 
  Clock, 
  ExternalLink, 
  Copy, 
  Check, 
  Share2, 
  MessageSquare, 
  Edit3, 
  Trash2, 
  Sparkles,
  FileText,
  CopyPlus,
  ArrowUpRight
} from 'lucide-react';

interface FichaCardProps {
  ficha: Ficha;
  onViewDetail: (ficha: Ficha) => void;
  onEdit: (ficha: Ficha) => void;
  onDuplicate: (ficha: Ficha) => void;
  onDelete: (id: string) => void;
}

export const FichaCard: React.FC<FichaCardProps> = ({
  ficha,
  onViewDetail,
  onEdit,
  onDuplicate,
  onDelete,
}) => {
  const [copiedWhatsApp, setCopiedWhatsApp] = useState(false);
  const [copiedLinkedIn, setCopiedLinkedIn] = useState(false);

  const handleCopyWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = ficha.whatsAppFormatted || `📌 *VACANTE:* ${ficha.title}\n🏢 *Empresa:* ${ficha.company}\n📍 *Ubicación:* ${ficha.location}\n💰 *Salario:* ${ficha.salary}\n👉 *Postular:* ${ficha.contactUrl}`;
    navigator.clipboard.writeText(text);
    setCopiedWhatsApp(true);
    setTimeout(() => setCopiedWhatsApp(false), 2000);
  };

  const handleCopyLinkedIn = (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = ficha.linkedInFormatted || `🚨 ¡VACANTE EN COLOMBIA! 🚨\n\nCargo: *${ficha.title}*\nEmpresa: ${ficha.company}\nUbicación: ${ficha.location}\nSalario: ${ficha.salary}\n\n#TrabajoSiHay #EmpleoBogota #SPE`;
    navigator.clipboard.writeText(text);
    setCopiedLinkedIn(true);
    setTimeout(() => setCopiedLinkedIn(false), 2000);
  };

  const isVacante = ficha.type === 'vacante';

  return (
    <div
      onClick={() => onViewDetail(ficha)}
      className="bg-white border border-black/15 hover:border-[#1A1A1A] transition-all cursor-pointer p-6 flex flex-col justify-between group relative shadow-xs"
    >
      {/* Top Header Tags */}
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span
              className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 ${
                isVacante
                  ? 'bg-[#1A1A1A] text-[#FAF9F6]'
                  : 'bg-[#E63946] text-white'
              }`}
            >
              {isVacante ? 'Vacante' : 'Candidato'}
            </span>

            <span className="text-[10px] border border-black/20 px-2 py-0.5 rounded-full italic font-serif text-stone-800">
              {ficha.modality}
            </span>

            {ficha.targetPlatform && (
              <span className="text-[9px] font-mono uppercase bg-stone-100 text-stone-700 px-1.5 py-0.5 border border-stone-200">
                {ficha.targetPlatform}
              </span>
            )}
          </div>

          {ficha.atsKeywords && ficha.atsKeywords.length > 0 && (
            <span className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-[#1A1A1A] font-mono">
              <Sparkles className="w-3 h-3 text-amber-600" />
              IA
            </span>
          )}
        </div>

        {/* Title & Company */}
        <h3 className="font-serif italic font-bold text-xl text-[#1A1A1A] group-hover:underline transition-all line-clamp-1">
          {ficha.title}
        </h3>

        <div className="flex items-center gap-1.5 text-xs text-stone-600 mt-1 font-sans">
          <Building2 className="w-3.5 h-3.5 text-stone-400" />
          <span className="truncate">{ficha.company}</span>
        </div>

        {/* Location & Salary in Editorial format */}
        <div className="mt-3.5 pt-3 border-t border-black/10 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans">
          <div className="flex items-center gap-1.5 text-stone-600">
            <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
            <span className="truncate">{ficha.location}</span>
          </div>

          <div className="flex items-center gap-1.5 font-bold text-[#1A1A1A]">
            <DollarSign className="w-3.5 h-3.5 text-stone-700 shrink-0" />
            <span className="truncate">{ficha.salary}</span>
          </div>
        </div>

        {/* Brief description */}
        <p className="mt-3 text-xs text-stone-700 line-clamp-2 leading-relaxed font-sans">
          {ficha.description}
        </p>

        {/* CNO tag if present */}
        {ficha.cnoCode && (
          <div className="mt-3 inline-block text-[10px] font-mono text-stone-600 bg-[#FAF9F6] px-2 py-0.5 border border-black/10">
            CNO: {ficha.cnoCode}
          </div>
        )}
      </div>

      {/* Card Actions Footer */}
      <div className="mt-5 pt-3 border-t border-black/10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <button
            title="Copiar formato WhatsApp"
            onClick={handleCopyWhatsApp}
            className="p-1.5 text-stone-600 hover:text-emerald-700 hover:bg-emerald-50 transition-colors"
          >
            {copiedWhatsApp ? <Check className="w-4 h-4 text-emerald-600" /> : <MessageSquare className="w-4 h-4" />}
          </button>

          <button
            title="Copiar formato LinkedIn"
            onClick={handleCopyLinkedIn}
            className="p-1.5 text-stone-600 hover:text-[#0077B5] hover:bg-blue-50 transition-colors"
          >
            {copiedLinkedIn ? <Check className="w-4 h-4 text-[#0077B5]" /> : <Share2 className="w-4 h-4" />}
          </button>

          <button
            title="Duplicar ficha"
            onClick={(e) => {
              e.stopPropagation();
              onDuplicate(ficha);
            }}
            className="p-1.5 text-stone-600 hover:text-[#1A1A1A] hover:bg-stone-100 transition-colors"
          >
            <CopyPlus className="w-4 h-4" />
          </button>

          <button
            title="Editar ficha"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(ficha);
            }}
            className="p-1.5 text-stone-600 hover:text-[#1A1A1A] hover:bg-stone-100 transition-colors"
          >
            <Edit3 className="w-4 h-4" />
          </button>

          <button
            title="Eliminar ficha"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(ficha.id);
            }}
            className="p-1.5 text-stone-400 hover:text-red-700 hover:bg-red-50 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onViewDetail(ficha);
          }}
          className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-1 group-hover:underline font-sans"
        >
          <span>Detalle</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
