import React, { useState } from 'react';
import { Ficha, FichaType, ModalityType, ContractType, EducationLevel } from '../types';
import { LOCALIDADES_BOGOTA } from '../data/portalesData';
import { CNO_DATABASE } from '../data/cnoDatabase';
import { 
  X, 
  Sparkles, 
  Briefcase, 
  UserCheck, 
  Building2, 
  MapPin, 
  DollarSign, 
  GraduationCap, 
  Clock, 
  Link as LinkIcon, 
  Check, 
  Loader2,
  FileText,
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface FichaEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (ficha: Ficha) => void;
  initialData?: Ficha | null;
}

export const FichaEditorModal: React.FC<FichaEditorModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
}) => {
  const isEditing = !!initialData;

  const [type, setType] = useState<FichaType>(initialData?.type || 'vacante');
  const [title, setTitle] = useState(initialData?.title || '');
  const [cnoCode, setCnoCode] = useState(initialData?.cnoCode || '');
  const [company, setCompany] = useState(initialData?.company || '');
  const [isConfidential, setIsConfidential] = useState(initialData?.isConfidential || false);
  const [location, setLocation] = useState(initialData?.location || 'Bogotá D.C. (Localidad Chapinero)');
  const [localityBogota, setLocalityBogota] = useState(initialData?.localityBogota || 'Chapinero (02)');
  const [modality, setModality] = useState<ModalityType>(initialData?.modality || 'Híbrido');
  const [contractType, setContractType] = useState<ContractType>(initialData?.contractType || 'Término Indefinido');
  const [salary, setSalary] = useState(initialData?.salary || '$2.500.000 - $3.500.000 COP + Prestaciones');
  const [educationLevel, setEducationLevel] = useState<EducationLevel>(initialData?.educationLevel || 'Profesional Universitario');
  const [experience, setExperience] = useState(initialData?.experience || '1 a 2 años');
  const [description, setDescription] = useState(initialData?.description || '');
  const [requirements, setRequirements] = useState(initialData?.requirements || '');
  const [benefits, setBenefits] = useState(initialData?.benefits || '');
  const [contactUrl, setContactUrl] = useState(initialData?.contactUrl || 'https://bogotatrabaja.gov.co/');
  const [targetPlatform, setTargetPlatform] = useState<'SPE' | 'Bogotá Trabaja' | 'LinkedIn' | 'General'>(
    initialData?.targetPlatform || 'Bogotá Trabaja'
  );

  // AI Assistance states
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [showAiPromptBox, setShowAiPromptBox] = useState(false);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [validationError, setValidationError] = useState('');

  if (!isOpen) return null;

  const handleGenerateDraftAi = async () => {
    if (!aiPrompt.trim()) return;
    setIsGeneratingAi(true);
    try {
      const response = await fetch('/api/gemini/generate-draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: aiPrompt, type }),
      });
      const data = await response.json();

      if (data.title) setTitle(data.title);
      if (data.company) setCompany(data.company);
      if (data.location) setLocation(data.location);
      if (data.modality) setModality(data.modality);
      if (data.contractType) setContractType(data.contractType);
      if (data.salary) setSalary(data.salary);
      if (data.educationLevel) setEducationLevel(data.educationLevel);
      if (data.experience) setExperience(data.experience);
      if (data.description) setDescription(data.description);
      if (data.requirements) setRequirements(data.requirements);
      if (data.benefits) setBenefits(data.benefits);
      if (data.cnoCode) setCnoCode(data.cnoCode);
      if (data.contactUrl) setContactUrl(data.contactUrl);

      setShowAiPromptBox(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleCnoSelect = (item: { code: string; name: string }) => {
    setCnoCode(`${item.code} - ${item.name}`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setValidationError('Por favor ingresa el título del cargo u ocupación.');
      return;
    }

    const fichaId = initialData?.id || `ficha-${Date.now()}`;
    const now = new Date().toISOString();

    const newFicha: Ficha = {
      id: fichaId,
      type,
      title: title.trim(),
      cnoCode: cnoCode.trim() || undefined,
      company: isConfidential ? 'Empresa Confidencial' : company.trim() || 'Empresa en Colombia',
      isConfidential,
      location: location.trim() || 'Bogotá D.C.',
      city: 'Bogotá D.C.',
      localityBogota,
      modality,
      contractType,
      salary: salary.trim() || 'A convenir',
      educationLevel,
      experience: experience.trim() || '1 año',
      description: description.trim() || `Oportunidad laboral para el cargo de ${title}.`,
      requirements: requirements.trim() || '• Experiencia y formación afín al cargo',
      benefits: benefits.trim() || '• Prestaciones de ley',
      contactUrl: contactUrl.trim() || 'https://bogotatrabaja.gov.co/',
      targetPlatform,
      createdAt: initialData?.createdAt || now,
      updatedAt: now,
      tags: [type === 'vacante' ? 'Vacante' : 'Candidato', modality, targetPlatform],
      optimizedSummary: initialData?.optimizedSummary,
      atsKeywords: initialData?.atsKeywords,
      whatsAppFormatted: initialData?.whatsAppFormatted,
      linkedInFormatted: initialData?.linkedInFormatted,
      speFormatted: initialData?.speFormatted,
    };

    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 }
    });

    onSave(newFicha);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-[#FAF9F6] max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl border-2 border-[#1A1A1A] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header - Editorial Style */}
        <div className="px-6 py-4 bg-[#1A1A1A] text-[#FAF9F6] flex items-center justify-between">
          <div>
            <span className="text-[9px] font-bold uppercase tracking-widest font-mono text-stone-400 block">
              Formulario Oficial de Homologación
            </span>
            <h3 className="text-xl font-serif italic font-bold text-white">
              {isEditing ? 'Editar Expediente de Empleo' : 'Publicar Nueva Ficha de Empleo'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-white p-1 hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* AI Quick Generator Bar */}
        <div className="bg-[#FAF9F6] border-b border-black/15 px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-[#1A1A1A] font-sans">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Asistente Gemini:</span>
              <span className="text-stone-600 font-normal">Autocompleta los campos automáticamente</span>
            </div>
            <button
              type="button"
              onClick={() => setShowAiPromptBox(!showAiPromptBox)}
              className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] hover:underline font-sans"
            >
              {showAiPromptBox ? 'Cerrar Asistente' : 'Redactar con IA'}
            </button>
          </div>

          {showAiPromptBox && (
            <div className="mt-3 flex items-center gap-2">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Ej. Auxiliar contable para empresa en Fontibón con Siigo y $2M..."
                className="flex-1 text-xs bg-white border border-black/20 px-3 py-2 text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] font-sans"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleGenerateDraftAi();
                  }
                }}
              />
              <button
                type="button"
                onClick={handleGenerateDraftAi}
                disabled={isGeneratingAi || !aiPrompt.trim()}
                className="px-4 py-2 bg-[#1A1A1A] hover:bg-black disabled:opacity-50 text-white text-xs font-bold uppercase tracking-wider shrink-0 flex items-center gap-1.5 transition-all font-sans"
              >
                {isGeneratingAi ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Redactando...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Generar</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 font-sans">
          {validationError && (
            <div className="p-3 bg-red-50 border border-red-300 text-xs text-red-800 flex items-center gap-2 font-mono">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Type Selector (Vacante vs Candidato) */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#1A1A1A] mb-2">
              Tipo de Expediente:
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setType('vacante')}
                className={`p-3 border text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                  type === 'vacante'
                    ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                    : 'bg-white text-stone-700 border-black/20 hover:border-black/40'
                }`}
              >
                <Briefcase className="w-4 h-4" />
                <span>Vacante (Empleador)</span>
              </button>

              <button
                type="button"
                onClick={() => setType('candidato')}
                className={`p-3 border text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                  type === 'candidato'
                    ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                    : 'bg-white text-stone-700 border-black/20 hover:border-black/40'
                }`}
              >
                <UserCheck className="w-4 h-4" />
                <span>Perfil (Candidato)</span>
              </button>
            </div>
          </div>

          {/* Row 1: Cargo & Plataforma */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1">
                Título del Cargo / Ocupación *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej. Desarrollador Full Stack, Auxiliar Contable..."
                className="w-full text-xs sm:text-sm bg-white border border-black/20 px-3.5 py-2.5 text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1">
                Portal Destino
              </label>
              <select
                value={targetPlatform}
                onChange={(e) => setTargetPlatform(e.target.value as any)}
                className="w-full text-xs sm:text-sm bg-white border border-black/20 px-3 py-2.5 text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
              >
                <option value="Bogotá Trabaja">Bogotá Trabaja</option>
                <option value="SPE">SPE Colombia</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="General">General / Multicanal</option>
              </select>
            </div>
          </div>

          {/* Row 2: Empresa & CNO */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1">
                {type === 'vacante' ? 'Empresa / Razón Social' : 'Nombre o Titular Profesional'}
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                disabled={isConfidential}
                placeholder={isConfidential ? 'Empresa Confidencial' : 'Ej. Tech Solutions S.A.S.'}
                className="w-full text-xs sm:text-sm bg-white border border-black/20 px-3.5 py-2.5 text-[#1A1A1A] disabled:bg-stone-100 focus:outline-none focus:border-[#1A1A1A]"
              />
              {type === 'vacante' && (
                <label className="mt-1.5 flex items-center gap-2 text-xs text-stone-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isConfidential}
                    onChange={(e) => setIsConfidential(e.target.checked)}
                    className="w-3.5 h-3.5 rounded-none accent-[#1A1A1A]"
                  />
                  <span>Mantener empresa confidencial</span>
                </label>
              )}
            </div>

            {/* Código CNO SENA / SPE */}
            <div>
              <label className="block text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1 flex items-center justify-between">
                <span>Código CNO SENA / SPE</span>
                <span className="text-[10px] font-mono text-stone-500">Requerido SPE</span>
              </label>
              <input
                type="text"
                value={cnoCode}
                onChange={(e) => setCnoCode(e.target.value)}
                placeholder="Ej. 2173 - Ingenieros de Software"
                className="w-full text-xs sm:text-sm bg-white border border-black/20 px-3.5 py-2.5 text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
              />
              <div className="mt-1 flex items-center gap-1.5 flex-wrap text-[10px] font-mono">
                <span className="text-stone-400">Comunes:</span>
                {CNO_DATABASE.slice(0, 3).map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => handleCnoSelect(item)}
                    className="text-stone-600 hover:text-black bg-stone-100 hover:bg-stone-200 px-1.5 py-0.5 border border-stone-200"
                  >
                    {item.code}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Row 3: Localidad Bogotá / Modalidad / Contrato */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1">
                Localidad de Bogotá / Zona
              </label>
              <select
                value={localityBogota}
                onChange={(e) => {
                  setLocalityBogota(e.target.value);
                  setLocation(`Bogotá D.C. (${e.target.value})`);
                }}
                className="w-full text-xs sm:text-sm bg-white border border-black/20 px-3 py-2.5 text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
              >
                {LOCALIDADES_BOGOTA.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1">
                Modalidad
              </label>
              <select
                value={modality}
                onChange={(e) => setModality(e.target.value as ModalityType)}
                className="w-full text-xs sm:text-sm bg-white border border-black/20 px-3 py-2.5 text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
              >
                <option value="Presencial">📍 Presencial</option>
                <option value="Híbrido">🏢 Híbrido</option>
                <option value="Remoto (Colombia)">🌐 Remoto (Toda Colombia)</option>
                <option value="Remoto (Internacional)">🌎 Remoto (Internacional)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1">
                Tipo de Contrato
              </label>
              <select
                value={contractType}
                onChange={(e) => setContractType(e.target.value as ContractType)}
                className="w-full text-xs sm:text-sm bg-white border border-black/20 px-3 py-2.5 text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
              >
                <option value="Término Indefinido">Término Indefinido</option>
                <option value="Término Fijo">Término Fijo</option>
                <option value="Obra o Labor">Obra o Labor</option>
                <option value="Prestación de Servicios">Prestación de Servicios</option>
                <option value="Aprendizaje SENA">Aprendizaje SENA</option>
              </select>
            </div>
          </div>

          {/* Row 4: Salario & Formación */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1">
                {type === 'vacante' ? 'Rango Salarial (COP)' : 'Aspiración Salarial (COP)'}
              </label>
              <input
                type="text"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="Ej. $2.500.000 - $3.500.000"
                className="w-full text-xs sm:text-sm bg-white border border-black/20 px-3.5 py-2.5 text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1">
                Nivel Educativo
              </label>
              <select
                value={educationLevel}
                onChange={(e) => setEducationLevel(e.target.value as EducationLevel)}
                className="w-full text-xs sm:text-sm bg-white border border-black/20 px-3 py-2.5 text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
              >
                <option value="Bachiller">Bachiller</option>
                <option value="Técnico Laboral / Profesional">Técnico Laboral / Profesional</option>
                <option value="Tecnólogo">Tecnólogo</option>
                <option value="Profesional Universitario">Profesional Universitario</option>
                <option value="Especialización / Maestría">Especialización / Maestría</option>
                <option value="No requiere título formal">Sin título formal</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1">
                Experiencia Requerida
              </label>
              <input
                type="text"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                placeholder="Ej. 1 a 2 años"
                className="w-full text-xs sm:text-sm bg-white border border-black/20 px-3.5 py-2.5 text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1">
              {type === 'vacante' ? 'Descripción del Cargo & Funciones' : 'Síntesis de Perfil Profesional'}
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe de forma clara las responsabilidades principales..."
              className="w-full text-xs sm:text-sm bg-white border border-black/20 p-3 text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
            />
          </div>

          {/* Requisitos */}
          <div>
            <label className="block text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1">
              Requisitos & Competencias Clave
            </label>
            <textarea
              rows={3}
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              placeholder="• Manejo de herramientas ofimáticas&#10;• Habilidad de comunicación&#10;• Residencia en Bogotá"
              className="w-full text-xs sm:text-sm bg-white border border-black/20 p-3 text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
            />
          </div>

          {/* Beneficios & Contacto */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1">
                Beneficios Laborales
              </label>
              <textarea
                rows={2}
                value={benefits}
                onChange={(e) => setBenefits(e.target.value)}
                placeholder="• Contrato directo&#10;• Auxilios de transporte"
                className="w-full text-xs sm:text-sm bg-white border border-black/20 p-3 text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1">
                Enlace de Postulación / Correo
              </label>
              <input
                type="text"
                value={contactUrl}
                onChange={(e) => setContactUrl(e.target.value)}
                placeholder="https://bogotatrabaja.gov.co/ o seleccion@empresa.com"
                className="w-full text-xs sm:text-sm bg-white border border-black/20 px-3.5 py-2.5 text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>
          </div>
        </form>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-[#FAF9F6] border-t border-black/15 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-stone-600 hover:text-black transition-colors"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            className="px-6 py-2.5 bg-[#1A1A1A] hover:bg-black text-white text-xs font-bold uppercase tracking-wider transition-all active:scale-95 flex items-center gap-2 shadow-xs"
          >
            <Check className="w-4 h-4" />
            <span>{isEditing ? 'Guardar Cambios' : 'Publicar Ficha'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
