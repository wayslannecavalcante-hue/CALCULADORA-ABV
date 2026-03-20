import React, { useState, useEffect } from 'react';
import { Settings, Save, Plus, Trash2, X, Trophy, Calculator, Info, Minus } from 'lucide-react';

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
  return `${day}-${month}`;
};

const CompactStatControl = ({ label, value, onChange }: { label: string, value: number, onChange: (v: number) => void }) => (
  <div className="flex flex-col items-center bg-white p-2 rounded-lg border border-gray-200 shadow-sm">
    <span className="text-[10px] font-bold text-gray-500 mb-1 text-center leading-tight h-6 flex items-center">{label}</span>
    <div className="flex items-center gap-1 w-full justify-between">
      <button onClick={() => onChange(Math.max(0, value - 1))} className="p-1 bg-red-50 text-red-500 hover:bg-red-100 rounded-md"><Minus size={14}/></button>
      <span className="font-bold text-gray-800 text-sm">{value}</span>
      <button onClick={() => onChange(value + 1)} className="p-1 bg-green-50 text-green-500 hover:bg-green-100 rounded-md"><Plus size={14}/></button>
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
    // Sort participants by score descending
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
    <div className="min-h-screen bg-[#5c94fc] relative overflow-hidden font-retro select-none">
      {/* Scenery - Ground */}
      <div className="absolute bottom-0 w-full h-24 sm:h-32 flex flex-col z-0">
        <div className="h-6 sm:h-8 bg-[#00a800] border-t-4 border-black w-full" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 20px)' }}></div>
        <div className="flex-1 bg-[#c84c0c] w-full relative" style={{ backgroundImage: 'radial-gradient(#000 15%, transparent 16%), radial-gradient(#000 15%, transparent 16%)', backgroundSize: '20px 20px', backgroundPosition: '0 0, 10px 10px' }}></div>
      </div>
      
      {/* Scenery - Pipe */}
      <div className="absolute bottom-24 sm:bottom-32 left-4 sm:left-10 w-16 sm:w-24 h-24 sm:h-32 flex flex-col items-center z-0">
        <div className="w-20 sm:w-28 h-8 sm:h-12 bg-[#00a800] border-4 border-black z-10"></div>
        <div className="w-16 sm:w-24 flex-1 border-l-4 border-r-4 border-black bg-[#00a800] shadow-[inset_-10px_0_rgba(0,0,0,0.2)] -mt-1"></div>
      </div>

      {/* Scenery - Coin */}
      <div className="absolute bottom-52 sm:bottom-72 left-8 sm:left-16 w-8 sm:w-12 h-10 sm:h-16 bg-[#f8d820] border-4 border-black rounded-full flex items-center justify-center animate-bounce z-0">
        <div className="w-2 sm:w-4 h-6 sm:h-10 border-2 sm:border-4 border-[#c8a008] rounded-full"></div>
      </div>

      {/* Scenery - Bricks Right */}
      <div className="hidden sm:grid absolute top-32 right-10 w-24 h-24 grid-cols-2 gap-1 border-4 border-black bg-black z-0">
         <div className="bg-[#c84c0c]"></div>
         <div className="bg-[#c84c0c]"></div>
         <div className="bg-[#c84c0c] col-span-2"></div>
         <div className="bg-[#c84c0c]"></div>
         <div className="bg-[#c84c0c]"></div>
      </div>

      {/* Scenery - Mushroom */}
      <div className="hidden sm:flex absolute bottom-32 right-16 flex-col items-center z-0">
        <div className="w-16 h-16 bg-[#f83800] border-4 border-black rounded-t-full relative overflow-hidden">
          <div className="absolute top-2 left-2 w-4 h-4 bg-white rounded-full"></div>
          <div className="absolute top-2 right-2 w-4 h-4 bg-white rounded-full"></div>
          <div className="absolute top-6 left-6 w-4 h-4 bg-white rounded-full"></div>
        </div>
        <div className="w-12 h-10 bg-[#f8d898] border-x-4 border-b-4 border-black rounded-b-xl flex justify-center items-start pt-1">
          <div className="w-2 h-4 bg-black rounded-full mx-1"></div>
          <div className="w-2 h-4 bg-black rounded-full mx-1"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center pt-8 sm:pt-16 px-4 pb-32">
        
        {/* Title Box */}
        <div className="bg-[#f8d820] border-4 border-black p-4 sm:p-6 mb-4 sm:mb-8 shadow-[inset_4px_4px_white,inset_-4px_-4px_#c8a008] transform hover:scale-105 transition-transform">
          <h1 className="text-lg sm:text-2xl md:text-3xl text-black text-center tracking-widest uppercase">
            PLACAR DIARIO - {getCurrentDate()}
          </h1>
        </div>

        {/* Table Box */}
        <div className="bg-black border-4 border-white p-1 sm:p-2 rounded-xl shadow-[0_0_0_4px_black,0_10px_20px_rgba(0,0,0,0.5)] w-full max-w-4xl overflow-x-auto">
          <table className="w-full text-white border-collapse min-w-[600px]">
            <thead>
              <tr>
                <th className="border-2 border-white p-3 sm:p-4 text-[#5c5cff] text-left text-xs sm:text-sm md:text-base tracking-wider w-1/2 relative">
                  PARTICIPANTES
                  <div className="absolute right-0 top-0 bottom-0 flex items-center justify-center translate-x-1/2">
                    <span className="text-white bg-black px-2">X</span>
                  </div>
                </th>
                <th className="border-2 border-white p-3 sm:p-4 text-[#f8d820] text-right text-xs sm:text-sm md:text-base tracking-wider w-1/2">PONTUAÇÃO</th>
              </tr>
            </thead>
            <tbody>
              {participants.map((p, index) => (
                <tr key={p.id} className="hover:bg-white/10 transition-colors">
                  <td className="border-2 border-white p-3 sm:p-4 text-left text-xs sm:text-sm md:text-base uppercase">
                    <div className="flex items-center gap-3">
                      {index === 0 && <Trophy className="w-5 h-5 text-yellow-400 inline-block animate-pulse" />}
                      {index === 1 && <Trophy className="w-5 h-5 text-gray-400 inline-block" />}
                      {index === 2 && <Trophy className="w-5 h-5 text-amber-600 inline-block" />}
                      {index > 2 && <span className="w-5 inline-block text-center text-gray-500">{index + 1}</span>}
                      {p.name}
                    </div>
                  </td>
                  <td className="border-2 border-white p-3 sm:p-4 text-right text-xs sm:text-sm md:text-base uppercase">
                    {p.score} pontos
                  </td>
                </tr>
              ))}
              {participants.length === 0 && (
                <tr>
                  <td colSpan={2} className="border-2 border-white p-8 text-center text-gray-500 text-sm">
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
        className="fixed top-6 right-6 bg-[#f8d820] p-3 rounded-full shadow-[0_4px_0_#c8a008,0_8px_15px_rgba(0,0,0,0.3)] z-50 hover:translate-y-1 hover:shadow-[0_2px_0_#c8a008,0_4px_10px_rgba(0,0,0,0.3)] active:translate-y-2 active:shadow-none transition-all border-4 border-black"
        title="Regras do Jogo"
      >
        <Info className="w-6 h-6 text-black" />
      </button>

      {/* Admin Button */}
      <button 
        onClick={openAdmin} 
        className="fixed bottom-6 right-6 bg-white px-6 py-4 rounded-full shadow-[0_4px_0_#ccc,0_8px_15px_rgba(0,0,0,0.3)] z-50 hover:translate-y-1 hover:shadow-[0_2px_0_#ccc,0_4px_10px_rgba(0,0,0,0.3)] active:translate-y-2 active:shadow-none transition-all border-4 border-black flex items-center gap-3"
        title="Abrir Calculadora / Gestora"
      >
        <Calculator className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
        <span className="font-black text-black text-sm sm:text-base uppercase tracking-widest">Calculadora</span>
      </button>

      {/* Rules Modal */}
      {showRules && (
        <div className="fixed inset-0 bg-black/80 z-[100] flex flex-col items-center justify-center p-4 font-retro backdrop-blur-sm">
          <div className="bg-[#f8d820] border-4 border-black p-4 mb-4 shadow-[inset_4px_4px_white,inset_-4px_-4px_#c8a008]">
            <h2 className="text-lg sm:text-xl md:text-2xl text-black text-center tracking-widest uppercase">
              REGRAS DO JOGO
            </h2>
          </div>
          <div className="bg-black border-4 border-white p-6 sm:p-8 rounded-xl shadow-[0_0_0_4px_black] w-full max-w-2xl relative">
            <button onClick={() => setShowRules(false)} className="absolute top-4 right-4 text-white hover:text-gray-300">
              <X className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>
            <div className="text-white space-y-6 text-xs sm:text-sm md:text-base leading-relaxed mt-4">
              <div className="flex items-center gap-3 justify-center mb-8">
                <span className="text-xl sm:text-2xl">🍄</span>
                <h3 className="text-base sm:text-lg md:text-xl">Pontuação do Game</h3>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xl sm:text-2xl">⭐</span>
                <p>Adesão = 20 pontos</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xl sm:text-2xl">🪙</span>
                <p>Inclusão = 15 pontos</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xl sm:text-2xl">🎯</span>
                <p>Substituição = 5 pontos</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xl sm:text-2xl">🔄</span>
                <p>Reativação = 5 pontos</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xl sm:text-2xl">👤</span>
                <p>Troca de Titularidade = 5 pontos</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Admin Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4 font-sans backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border-4 border-blue-500">
            <div className="flex justify-between items-center mb-6 border-b pb-4">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <Settings className="w-6 h-6 text-blue-500" />
                Tela da Gestora
              </h2>
              <button onClick={() => setIsEditing(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="block text-sm font-bold text-gray-700">Participantes</label>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                    A lista será ordenada automaticamente pela pontuação
                  </span>
                </div>
                
                <div className="space-y-4">
                  {tempParticipants.map((p, index) => (
                    <div key={p.id} className="flex flex-col gap-3 bg-gray-50 p-4 rounded-xl border border-gray-200 hover:border-blue-300 transition-colors">
                      <div className="flex gap-3 items-center">
                        <div className="flex-1">
                          <input 
                            type="text" 
                            value={p.name}
                            onChange={e => updateTempParticipant(p.id, 'name', e.target.value)}
                            className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none font-medium uppercase"
                            placeholder="Nome do Participante"
                          />
                        </div>
                        <div className="w-20 sm:w-24 flex flex-col items-center justify-center bg-white border border-gray-300 rounded-lg py-1 shadow-inner">
                          <span className="text-[10px] text-gray-500 font-bold leading-none">TOTAL</span>
                          <span className="font-black text-blue-600 text-lg">{p.score}</span>
                        </div>
                        <button 
                          onClick={() => removeTempParticipant(p.id)} 
                          className="p-2.5 text-red-500 hover:bg-red-100 hover:text-red-700 rounded-lg transition-colors"
                          title="Remover"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                        <CompactStatControl label="Adesão (20)" value={p.stats.adesao} onChange={(v) => updateTempStat(p.id, 'adesao', v)} />
                        <CompactStatControl label="Inclusão (15)" value={p.stats.inclusao} onChange={(v) => updateTempStat(p.id, 'inclusao', v)} />
                        <CompactStatControl label="Substituição (5)" value={p.stats.substituicao} onChange={(v) => updateTempStat(p.id, 'substituicao', v)} />
                        <CompactStatControl label="Reativação (5)" value={p.stats.reativacao} onChange={(v) => updateTempStat(p.id, 'reativacao', v)} />
                        <CompactStatControl label="Troca Tit. (5)" value={p.stats.troca} onChange={(v) => updateTempStat(p.id, 'troca', v)} />
                      </div>
                    </div>
                  ))}
                  
                  {tempParticipants.length === 0 && (
                    <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-300 rounded-xl">
                      Nenhum participante. Adicione um abaixo.
                    </div>
                  )}
                </div>
                
                <button 
                  onClick={addTempParticipant} 
                  className="mt-4 w-full py-3 flex items-center justify-center gap-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl font-bold transition-colors border border-blue-200"
                >
                  <Plus className="w-5 h-5" /> Adicionar Novo Participante
                </button>
              </div>
              
              <div className="flex justify-end gap-3 pt-6 border-t mt-8">
                <button 
                  onClick={() => setIsEditing(false)} 
                  className="px-6 py-3 text-gray-600 hover:bg-gray-100 rounded-xl font-bold transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSave} 
                  className="px-6 py-3 bg-green-500 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-green-600 shadow-lg shadow-green-500/30 transition-all active:scale-95"
                >
                  <Save className="w-5 h-5" /> Salvar e Atualizar Placar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
