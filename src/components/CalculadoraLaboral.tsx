import React, { useState, useMemo } from 'react';
import { DollarSign, Calculator, HelpCircle, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

export const CalculadoraLaboral: React.FC = () => {
  // Typical Colombian minimum wage & transport allowance benchmarks
  const SMLMV_2026 = 1423500; // Benchmark reference COP
  const AUX_TRANSPORTE_2026 = 200000; // Benchmark reference COP

  const [salarioBruto, setSalarioBruto] = useState<number>(3000000);
  const [aplicaAuxilio, setAplicaAuxilio] = useState<boolean>(true);
  const [tipoRiesgoArl, setTipoRiesgoArl] = useState<number>(0.00522); // Riesgo 1 administrativo

  const calculos = useMemo(() => {
    const bruto = Math.max(0, salarioBruto || 0);

    // Empleado deductions (4% salud, 4% pension)
    const aporteSaludEmpleado = bruto * 0.04;
    const aportePensionEmpleado = bruto * 0.04;

    // Fondo solidaridad pensional (1% si > 4 SMLMV)
    let fsp = 0;
    if (bruto >= 4 * SMLMV_2026) {
      fsp = bruto * 0.01;
    }

    // Auxilio de transporte (aplica si gana hasta 2 SMLMV)
    const recibeAuxilio = aplicaAuxilio && bruto <= 2 * SMLMV_2026;
    const auxilioTransporte = recibeAuxilio ? AUX_TRANSPORTE_2026 : 0;

    // Salario Neto Empleado
    const totalDeducciones = aporteSaludEmpleado + aportePensionEmpleado + fsp;
    const salarioNeto = bruto - totalDeducciones + auxilioTransporte;

    // Costo Empleador
    // Seguridad social empleador (Pensión 12%, ARL según riesgo)
    const aportePensionEmpresa = bruto * 0.12;
    const aporteArlEmpresa = bruto * tipoRiesgoArl;
    // Salud 8.5% (exonerado para salarios < 10 SMLMV bajo Art 114-1 ET)
    const aporteSaludEmpresa = bruto >= 10 * SMLMV_2026 ? bruto * 0.085 : 0;

    // Parafiscales (Caja 4%, SENA 2%, ICBF 3% - Sena e ICBF exonerados < 10 SMLMV)
    const cajaCompensacion = bruto * 0.04;
    const sena = bruto >= 10 * SMLMV_2026 ? bruto * 0.02 : 0;
    const icbf = bruto >= 10 * SMLMV_2026 ? bruto * 0.03 : 0;

    // Prestaciones sociales (base = bruto + auxilio)
    const basePrestaciones = bruto + auxilioTransporte;
    const primaServicios = basePrestaciones * (8.33 / 100);
    const cesantias = basePrestaciones * (8.33 / 100);
    const interesesCesantias = cesantias * 0.12;
    const vacaciones = bruto * (4.17 / 100);

    const totalCostoEmpresa =
      bruto +
      auxilioTransporte +
      aportePensionEmpresa +
      aporteArlEmpresa +
      aporteSaludEmpresa +
      cajaCompensacion +
      sena +
      icbf +
      primaServicios +
      cesantias +
      interesesCesantias +
      vacaciones;

    return {
      bruto,
      aporteSaludEmpleado,
      aportePensionEmpleado,
      fsp,
      auxilioTransporte,
      totalDeducciones,
      salarioNeto,
      totalCostoEmpresa,
      primaServicios,
      cesantias,
      interesesCesantias,
      vacaciones,
      cajaCompensacion,
      aportePensionEmpresa,
      aporteArlEmpresa,
    };
  }, [salarioBruto, aplicaAuxilio, tipoRiesgoArl, SMLMV_2026, AUX_TRANSPORTE_2026]);

  const formatCOP = (val: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="space-y-8">
      {/* Title Header */}
      <div className="bg-[#FAF9F6] p-6 sm:p-8 border border-black/15">
        <div className="border-b-2 border-[#1A1A1A] pb-4">
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-60 font-sans block">
            Módulo de Cálculo Laboral • Normativa Colombia
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif italic text-[#1A1A1A] mt-0.5">
            Calculadora Salarial (Neto vs. Bruto)
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 font-sans mt-1">
            Simula las deducciones de ley para el trabajador y la provisión mensualizada de contratación para el empleador.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Parameters */}
        <div className="bg-[#FAF9F6] p-6 border border-black/15 space-y-5">
          <h3 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-[0.2em] font-sans flex items-center gap-2">
            <Calculator className="w-4 h-4" />
            Parámetros del Salario
          </h3>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-700 mb-1 font-sans">
              Salario Base Mensual (COP)
            </label>
            <div className="relative">
              <input
                type="number"
                step="50000"
                min="0"
                value={salarioBruto}
                onChange={(e) => setSalarioBruto(Number(e.target.value))}
                className="w-full text-base font-bold text-[#1A1A1A] bg-white border border-black/20 px-3.5 py-2.5 focus:outline-none focus:border-[#1A1A1A] font-mono"
              />
              <span className="absolute right-3.5 top-3 text-xs font-bold text-stone-400 font-mono">COP</span>
            </div>
          </div>

          {/* Quick Benchmark Buttons */}
          <div className="space-y-1.5 font-sans">
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">Montos frecuentes:</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSalarioBruto(SMLMV_2026)}
                className="text-xs p-2 bg-white hover:bg-stone-100 border border-black/15 text-left font-medium"
              >
                1 SMLMV
              </button>
              <button
                type="button"
                onClick={() => setSalarioBruto(2500000)}
                className="text-xs p-2 bg-white hover:bg-stone-100 border border-black/15 text-left font-medium"
              >
                $2.500.000 COP
              </button>
              <button
                type="button"
                onClick={() => setSalarioBruto(4000000)}
                className="text-xs p-2 bg-white hover:bg-stone-100 border border-black/15 text-left font-medium"
              >
                $4.000.000 COP
              </button>
              <button
                type="button"
                onClick={() => setSalarioBruto(6500000)}
                className="text-xs p-2 bg-white hover:bg-stone-100 border border-black/15 text-left font-medium"
              >
                $6.500.000 COP
              </button>
            </div>
          </div>

          {/* Auxilio Transporte */}
          <div className="font-sans">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-stone-700 select-none">
              <input
                type="checkbox"
                checked={aplicaAuxilio}
                onChange={(e) => setAplicaAuxilio(e.target.checked)}
                className="w-4 h-4 rounded-none accent-[#1A1A1A]"
              />
              <span>Incluir Auxilio de Transporte (≤ 2 SMLMV)</span>
            </label>
          </div>

          {/* ARL Risk */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-700 mb-1 font-sans">
              Nivel de Riesgo ARL
            </label>
            <select
              value={tipoRiesgoArl}
              onChange={(e) => setTipoRiesgoArl(Number(e.target.value))}
              className="w-full text-xs bg-white border border-black/20 px-3 py-2 text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] font-sans"
            >
              <option value="0.00522">Clase I (0.522% - Oficinas / Administrativo)</option>
              <option value="0.01044">Clase II (1.044% - Comercio / Almacén)</option>
              <option value="0.02436">Clase III (2.436% - Manufactura / Bodega)</option>
              <option value="0.04350">Clase IV (4.350% - Transporte / Construcción)</option>
              <option value="0.06960">Clase V (6.960% - Alto riesgo / Minería)</option>
            </select>
          </div>
        </div>

        {/* Output 1: Salario Neto Empleado (Dark Box) */}
        <div className="bg-[#1A1A1A] text-[#FAF9F6] p-6 border-2 border-[#1A1A1A] flex flex-col justify-between">
          <div>
            <span className="text-[9px] font-bold uppercase tracking-widest bg-white/20 px-2 py-0.5 font-mono">
              Para el Trabajador / Candidato
            </span>
            <h3 className="text-2xl font-serif italic text-white mt-2">Salario Neto Mensual</h3>
            <p className="text-xs text-stone-300 font-sans mt-0.5">
              Valor líquido a recibir en cuenta bancaria.
            </p>

            <div className="mt-4 p-4 bg-white/10 border border-white/15">
              <span className="text-[10px] font-bold uppercase tracking-wider text-stone-300 block font-sans">
                Neto Mensual Estimado:
              </span>
              <p className="text-3xl font-serif italic font-bold text-emerald-300 tracking-tight mt-1 font-mono">
                {formatCOP(calculos.salarioNeto)}
              </p>
            </div>

            {/* Deductions */}
            <div className="mt-4 space-y-2 text-xs font-mono text-stone-300 pt-3 border-t border-white/20">
              <div className="flex justify-between">
                <span>Salario Bruto Base:</span>
                <span className="text-white font-bold">{formatCOP(calculos.bruto)}</span>
              </div>
              <div className="flex justify-between text-red-300">
                <span>(-) Salud Empleado (4%):</span>
                <span>-{formatCOP(calculos.aporteSaludEmpleado)}</span>
              </div>
              <div className="flex justify-between text-red-300">
                <span>(-) Pensión Empleado (4%):</span>
                <span>-{formatCOP(calculos.aportePensionEmpleado)}</span>
              </div>
              {calculos.fsp > 0 && (
                <div className="flex justify-between text-red-300">
                  <span>(-) Fondo Solidaridad (1%):</span>
                  <span>-{formatCOP(calculos.fsp)}</span>
                </div>
              )}
              {calculos.auxilioTransporte > 0 && (
                <div className="flex justify-between text-emerald-300">
                  <span>(+) Auxilio Transporte de Ley:</span>
                  <span>+{formatCOP(calculos.auxilioTransporte)}</span>
                </div>
              )}
            </div>
          </div>

          <p className="text-[10px] text-stone-400 font-mono mt-6 pt-3 border-t border-white/15">
            * Conforme al Código Sustantivo del Trabajo de Colombia.
          </p>
        </div>

        {/* Output 2: Costo Total Empleador */}
        <div className="bg-[#FAF9F6] p-6 border border-black/15 flex flex-col justify-between">
          <div>
            <span className="text-[9px] font-bold uppercase tracking-widest bg-stone-200 text-stone-800 px-2 py-0.5 font-mono">
              Para el Empleador / Empresa
            </span>
            <h3 className="text-2xl font-serif italic text-[#1A1A1A] mt-2">Costo Total de Contratación</h3>
            <p className="text-xs text-stone-600 font-sans mt-0.5">
              Provisión mensualizada con prestaciones y parafiscales.
            </p>

            <div className="mt-4 p-4 bg-white border border-black/20">
              <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block font-sans">
                Costo Total Empresa:
              </span>
              <p className="text-3xl font-serif italic font-bold text-[#1A1A1A] tracking-tight mt-1 font-mono">
                {formatCOP(calculos.totalCostoEmpresa)}
              </p>
            </div>

            {/* Provisions Breakdown */}
            <div className="mt-4 space-y-1.5 text-xs font-mono text-stone-700 pt-3 border-t border-black/10">
              <div className="flex justify-between">
                <span>Pensión Empresa (12%):</span>
                <span>{formatCOP(calculos.aportePensionEmpresa)}</span>
              </div>
              <div className="flex justify-between">
                <span>Caja Compensación (4%):</span>
                <span>{formatCOP(calculos.cajaCompensacion)}</span>
              </div>
              <div className="flex justify-between">
                <span>ARL Laboral:</span>
                <span>{formatCOP(calculos.aporteArlEmpresa)}</span>
              </div>
              <div className="flex justify-between">
                <span>Cesantías (8.33%):</span>
                <span>{formatCOP(calculos.cesantias)}</span>
              </div>
              <div className="flex justify-between">
                <span>Prima de Servicios (8.33%):</span>
                <span>{formatCOP(calculos.primaServicios)}</span>
              </div>
              <div className="flex justify-between">
                <span>Vacaciones (4.17%):</span>
                <span>{formatCOP(calculos.vacaciones)}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-black/10 flex items-center gap-1.5 text-[11px] text-stone-700 font-mono">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
            <span>Exoneración SENA/ICBF aplicada (&lt; 10 SMLMV)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
