import React, { useState, useEffect } from 'react';
import { Settings, Save, Plus, Trash2, X, Trophy, Calculator, Info, Minus, Medal } from 'lucide-react';

type Stats = {
  adesao: number;
  inclusao: number;
  substituicao: number;
  reativacao: number;
  troca: number;
};

type Participant = {
  id: string;
  name: string;
  score: number;
  stats: Stats;
};

const POINTS = {
  adesao: 20,
  inclusao: 15,
  substituicao: 5,
  reativacao: 5,
  troca: 5
};

const defaultStats: Stats = { adesao: 0, inclusao: 0, substituicao: 0, reativacao: 0, troca: 0 };

const getCurrentDate = () => {
  const today = new Date();
  const day = String(today.getDate()).padStart(2, '0');
  const month = String(today.getMonth() + 1).padStart(2, '0');
  return `${day}/${month}`;
};

const CompactStatControl = ({ label, value, onChange, color }: { label: string, value: number, onChange: (v: number) => void, color: string }) => (
  <div 
    className="flex flex-col items-center p-3 rounded-2xl border transition-all hover:shadow-sm"
    style={{ backgroundColor: `${color}15`, borderColor: `${color}30`, color: color }}
  >
    <span className="text-[10px] font-black mb-2 text-center uppercase tracking-wider opacity-90">{label}</span>
    <div className="flex items-center gap-2 w-full justify-between px-1">
      <button 
        onClick={() => onChange(Math.max(0, value - 1))} 
        className="p-1.5 rounded-lg transition-colors hover:bg-white/80 active:scale-95"
      >
        <Minus size={16} strokeWidth={3}/>
      </button>
      <span className="font-black text-lg">{value}</span>
      <button 
        onClick={() => onChange(value + 1)} 
        className="p-1.5 rounded-lg transition-colors hover:bg-white/80 active:scale-95"
      >
        <Plus size={16} strokeWidth={3}/>
      </button>
    </div>
  </div>
);

export default function App() {
  const [participants, setParticipants] = useState<Participant[]>([
    { id: '1', name: 'ANDRE', score: 115, stats: { adesao: 5, inclusao: 1, substituicao: 0, reativacao: 0, troca: 0 } },
    { id: '2', name: 'LUANA', score: 90, stats: { adesao: 3, inclusao: 2, substituicao: 0, reativacao: 0, troca: 0 } },
    { id: '3', name: 'VICTORIA', score: 55, stats: { adesao: 2, inclusao: 1, substituicao: 0, reativacao: 0, troca: 0 } },
    { id: '4', name: 'JESSICA', score: 80, stats: { adesao: 4, inclusao: 0, substituicao: 0, reativacao: 0, troca: 0 } },
    { id: '5', name: 'MICAELA', score: 35, stats: { adesao: 1, inclusao: 1, substituicao: 0, reativacao: 0, troca: 0 } },
  ]);
  
  const [isEditing, setIsEditing] = useState(false);
  const [showRules, setShowRules] = useState(false);
  
  const [tempParticipants, setTempParticipants] = useState<Participant[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('scoreboard_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.participants) {
          const migrated = parsed.participants.map((p: any) => ({
            ...p,
            stats: p.stats || { ...defaultStats }
          }));
          setParticipants(migrated);
        }
      } catch (e) {
        console.error('Failed to parse saved data');
      }
    }
  }, []);

  const openAdmin = () => {
    setTempParticipants([...participants.map(p => ({ ...p, stats: { ...p.stats } }))]);
    setIsEditing(true);
  };

  const handleSave = () => {
    const sorted = [...tempParticipants].sort((a, b) => b.score - a.score);
    setParticipants(sorted);
    localStorage.setItem('scoreboard_data', JSON.stringify({ participants: sorted }));
    setIsEditing(false);
  };

  const updateTempParticipant = (id: string, field: keyof Participant, value: string | number) => {
    setTempParticipants(prev => prev.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const calculateScore = (stats: Stats) => {
    return (stats.adesao * POINTS.adesao) +
           (stats.inclusao * POINTS.inclusao) +
           (stats.substituicao * POINTS.substituicao) +
           (stats.reativacao * POINTS.reativacao) +
           (stats.troca * POINTS.troca);
  };

  const updateTempStat = (id: string, field: keyof Stats, value: number) => {
    setTempParticipants(prev => prev.map(p => {
      if (p.id === id) {
        const newStats = { ...p.stats, [field]: value };
        return { ...p, stats: newStats, score: calculateScore(newStats) };
      }
      return p;
    }));
  };

  const removeTempParticipant = (id: string) => {
    setTempParticipants(prev => prev.filter(p => p.id !== id));
  };

  const addTempParticipant = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    setTempParticipants(prev => [...prev, { id: newId, name: 'NOVO', score: 0, stats: { ...defaultStats } }]);
  };

  return (
    <div className="min-h-screen bg-[#f0f4f8] relative overflow-x-hidden font-sans text-[#333846] select-none selection:bg-[#1a657d] selection:text-white pb-32">
      
      {/* Colorful Background Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#1a657d] rounded-full mix-blend-multiply filter blur-[100px] opacity-40 pointer-events-none animate-pulse"></div>
      <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-[#df9f33] rounded-full mix-blend-multiply filter blur-[100px] opacity-40 pointer-events-none animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-[#cc4e4e] rounded-full mix-blend-multiply filter blur-[120px] opacity-30 pointer-events-none animate-pulse" style={{ animationDelay: '2s' }}></div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center pt-12 sm:pt-20 px-4 max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="mb-10 sm:mb-16 flex flex-col items-center bg-white/70 backdrop-blur-md px-12 py-8 rounded-3xl shadow-lg border border-white/60 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#1a657d] via-[#cc4e4e] to-[#df9f33]"></div>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-4 h-4 rounded-full bg-[#1a657d] shadow-md"></span>
            <span className="w-4 h-4 rounded-full bg-[#cc4e4e] shadow-md"></span>
            <span className="w-4 h-4 rounded-full bg-[#df9f33] shadow-md"></span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight uppercase bg-gradient-to-r from-[#1a657d] via-[#cc4e4e] to-[#df9f33] text-transparent bg-clip-text drop-shadow-sm text-center">
            Placar Diário
          </h1>
          <p className="text-[#333846] font-bold mt-4 tracking-widest uppercase text-sm sm:text-base bg-white/90 px-6 py-2 rounded-full shadow-md border border-slate-100 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            {getCurrentDate()}
          </p>
        </div>

        {/* Table Box */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-white w-full overflow-hidden">
          <table className="w-full text-[#333846] border-collapse min-w-[500px]">
            <thead className="bg-[#333846] text-white">
              <tr>
                <th className="p-5 sm:p-6 text-left text-sm font-bold uppercase tracking-wider w-1/2">Participantes</th>
                <th className="p-5 sm:p-6 text-right text-sm font-bold uppercase tracking-wider w-1/2">Pontuação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {participants.map((p, index) => {
                let rowClass = "hover:bg-slate-50/80 transition-colors group border-l-4 border-transparent";
                let badgeColor = "bg-[#333846]";
                let icon = <span className="text-sm font-bold text-slate-400 w-6 text-center">{index + 1}</span>;
                
                if (index === 0) {
                  rowClass = "bg-gradient-to-r from-[#df9f33]/20 to-transparent border-l-4 border-[#df9f33] hover:from-[#df9f33]/30 transition-colors";
                  badgeColor = "bg-[#df9f33] text-white shadow-lg shadow-[#df9f33]/40";
                  icon = <Trophy className="w-7 h-7 text-[#df9f33] drop-shadow-md" />;
                } else if (index === 1) {
                  rowClass = "bg-gradient-to-r from-slate-300/50 to-transparent border-l-4 border-slate-400 hover:from-slate-300/80 transition-colors";
                  badgeColor = "bg-slate-400 text-white shadow-lg shadow-slate-400/40";
                  icon = <Medal className="w-7 h-7 text-slate-400 drop-shadow-md" />;
                } else if (index === 2) {
                  rowClass = "bg-gradient-to-r from-[#cc4e4e]/20 to-transparent border-l-4 border-[#cc4e4e] hover:from-[#cc4e4e]/30 transition-colors";
                  badgeColor = "bg-[#cc4e4e] text-white shadow-lg shadow-[#cc4e4e]/40";
                  icon = <Medal className="w-7 h-7 text-[#cc4e4e] drop-shadow-md" />;
                } else {
                  rowClass = "hover:bg-[#1a657d]/5 transition-colors group border-l-4 border-transparent hover:border-[#1a657d]/30";
                  badgeColor = "bg-[#333846] text-white";
                }

                return (
                  <tr key={p.id} className={rowClass}>
                    <td className="p-4 sm:p-6 text-left">
                      <div className="flex items-center gap-4">
                        <div className="w-10 flex justify-center items-center">
                          {icon}
                        </div>
                        <span className="font-black text-base sm:text-lg uppercase tracking-wide text-[#333846]">{p.name}</span>
                      </div>
                    </td>
                    <td className="p-4 sm:p-6 text-right">
                      <div className={`inline-flex items-baseline justify-center px-5 py-2 rounded-full ${badgeColor}`}>
                        <span className="font-black text-xl sm:text-2xl">{p.score}</span>
                        <span className="text-xs font-bold ml-1 uppercase tracking-wider opacity-90">pts</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {participants.length === 0 && (
                <tr>
                  <td colSpan={2} className="p-12 text-center text-slate-400 text-sm font-medium">
                    Nenhum participante cadastrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info Button */}
      <button 
        onClick={() => setShowRules(true)} 
        className="fixed top-6 right-6 bg-white p-3.5 rounded-full shadow-lg border border-white text-[#1a657d] hover:text-white hover:bg-[#df9f33] hover:border-[#df9f33] hover:shadow-xl hover:-translate-y-1 transition-all z-50 group"
        title="Regras de Pontuação"
      >
        <Info className="w-6 h-6 group-hover:scale-110 transition-transform" />
      </button>

      {/* Admin Button */}
      <button 
        onClick={openAdmin} 
        className="fixed bottom-8 right-8 bg-gradient-to-r from-[#1a657d] via-[#2a85a0] to-[#df9f33] bg-size-200 hover:bg-right text-white px-6 py-4 rounded-full shadow-lg shadow-[#1a657d]/30 hover:shadow-xl hover:shadow-[#df9f33]/40 hover:-translate-y-1 transition-all duration-500 flex items-center gap-3 z-50 border border-white/20"
        title="Abrir Calculadora / Gestora"
      >
        <Calculator className="w-6 h-6 animate-bounce" style={{ animationDuration: '3s' }} />
        <span className="font-black text-sm sm:text-base uppercase tracking-wider">Calculadora</span>
      </button>

      {/* Rules Modal */}
      {showRules && (
        <div className="fixed inset-0 bg-slate-900/60 z-[100] flex items-center justify-center p-4 backdrop-blur-md transition-opacity">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-100">
            <div className="p-6 sm:p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-black text-[#333846] uppercase tracking-tight">
                  Regras de Pontuação
                </h2>
                <button onClick={() => setShowRules(false)} className="text-slate-400 hover:text-[#cc4e4e] bg-slate-100 hover:bg-red-50 rounded-full transition-colors p-2">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 rounded-2xl border" style={{ backgroundColor: '#1a657d15', borderColor: '#1a657d30' }}>
                  <span className="font-bold text-[#1a657d] uppercase text-sm">Adesão</span>
                  <span className="font-black text-[#1a657d] text-lg">20 pts</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl border" style={{ backgroundColor: '#df9f3315', borderColor: '#df9f3330' }}>
                  <span className="font-bold text-[#df9f33] uppercase text-sm">Inclusão</span>
                  <span className="font-black text-[#df9f33] text-lg">15 pts</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl border" style={{ backgroundColor: '#cc4e4e15', borderColor: '#cc4e4e30' }}>
                  <span className="font-bold text-[#cc4e4e] uppercase text-sm">Substituição</span>
                  <span className="font-black text-[#cc4e4e] text-lg">5 pts</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl border" style={{ backgroundColor: '#33384615', borderColor: '#33384630' }}>
                  <span className="font-bold text-[#333846] uppercase text-sm">Reativação</span>
                  <span className="font-black text-[#333846] text-lg">5 pts</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl border" style={{ backgroundColor: '#2a85a015', borderColor: '#2a85a030' }}>
                  <span className="font-bold text-[#2a85a0] uppercase text-sm">Troca de Titularidade</span>
                  <span className="font-black text-[#2a85a0] text-lg">5 pts</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Admin Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-slate-900/60 z-[100] flex items-center justify-center p-4 backdrop-blur-md">
          <div className="bg-white rounded-3xl w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl border border-slate-100 overflow-hidden">
            
            {/* Modal Header */}
            <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-white z-10">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-gradient-to-br from-[#1a657d] to-[#2a85a0] rounded-xl shadow-md">
                  <Calculator className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-black text-[#333846] uppercase tracking-wide">
                  Calculadora Gestora
                </h2>
              </div>
              <button onClick={() => setIsEditing(false)} className="p-2 text-slate-400 hover:text-[#cc4e4e] bg-slate-100 hover:bg-red-50 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 bg-slate-50/80">
              <div className="flex justify-between items-center mb-6">
                <label className="block text-sm font-black text-[#333846] uppercase tracking-wider">Participantes</label>
                <span className="text-xs font-bold text-[#1a657d] bg-[#1a657d]/10 px-3 py-1.5 rounded-full border border-[#1a657d]/20 uppercase tracking-wider">
                  Ordenação automática
                </span>
              </div>
              
              <div className="space-y-5">
                {tempParticipants.map((p) => (
                  <div key={p.id} className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-6">
                      <div className="flex-1 w-full">
                        <input 
                          type="text" 
                          value={p.name}
                          onChange={e => updateTempParticipant(p.id, 'name', e.target.value)}
                          className="w-full border-b-2 border-slate-200 bg-transparent px-2 py-2 focus:border-[#1a657d] outline-none font-black text-xl uppercase text-[#333846] transition-colors placeholder:text-slate-300"
                          placeholder="NOME DO PARTICIPANTE"
                        />
                      </div>
                      <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                        <div className="flex items-center gap-3 bg-[#333846] px-5 py-2.5 rounded-2xl shadow-inner">
                          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Total</span>
                          <span className="font-black text-white text-2xl">{p.score}</span>
                        </div>
                        <button 
                          onClick={() => removeTempParticipant(p.id)} 
                          className="p-3 text-slate-400 hover:bg-red-50 hover:text-[#cc4e4e] rounded-xl transition-colors"
                          title="Remover participante"
                        >
                          <Trash2 className="w-6 h-6" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
                      <CompactStatControl label="Adesão (20)" value={p.stats.adesao} onChange={(v) => updateTempStat(p.id, 'adesao', v)} color="#1a657d" />
                      <CompactStatControl label="Inclusão (15)" value={p.stats.inclusao} onChange={(v) => updateTempStat(p.id, 'inclusao', v)} color="#df9f33" />
                      <CompactStatControl label="Subst. (5)" value={p.stats.substituicao} onChange={(v) => updateTempStat(p.id, 'substituicao', v)} color="#cc4e4e" />
                      <CompactStatControl label="Reativ. (5)" value={p.stats.reativacao} onChange={(v) => updateTempStat(p.id, 'reativacao', v)} color="#333846" />
                      <CompactStatControl label="Troca (5)" value={p.stats.troca} onChange={(v) => updateTempStat(p.id, 'troca', v)} color="#2a85a0" />
                    </div>
                  </div>
                ))}
                
                {tempParticipants.length === 0 && (
                  <div className="text-center py-16 text-slate-400 border-2 border-dashed border-slate-300 rounded-3xl bg-white">
                    <p className="font-bold uppercase tracking-wider">Nenhum participante. Adicione um abaixo.</p>
                  </div>
                )}
              </div>
              
              <button 
                onClick={addTempParticipant} 
                className="mt-6 w-full py-5 flex items-center justify-center gap-2 text-[#1a657d] bg-[#1a657d]/5 hover:bg-[#1a657d]/10 rounded-2xl font-black transition-colors border border-[#1a657d]/20 uppercase tracking-wider text-sm"
              >
                <Plus className="w-6 h-6" /> Adicionar Participante
              </button>
            </div>
            
            {/* Modal Footer */}
            <div className="p-6 border-t border-slate-100 bg-white flex justify-end gap-4 z-10">
              <button 
                onClick={() => setIsEditing(false)} 
                className="px-6 py-3.5 text-slate-500 hover:bg-slate-100 rounded-xl font-bold transition-colors uppercase text-sm tracking-wider"
              >
                Cancelar
              </button>
              <button 
                onClick={handleSave} 
                className="px-8 py-3.5 bg-gradient-to-r from-[#1a657d] to-[#2a85a0] text-white rounded-xl font-black flex items-center gap-2 hover:shadow-lg hover:shadow-[#1a657d]/30 transition-all active:scale-95 uppercase text-sm tracking-wider"
              >
                <Save className="w-5 h-5" /> Salvar Placar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
