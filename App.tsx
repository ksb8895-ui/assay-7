import React, { useState, useCallback } from 'react';
import { generateEssayWithClinic } from './services/geminiService';
import { GenerationStatus, EssayGenerationResult, EssayLengthType, ModelingStageType, PrecisionPolish } from './types';
import { ESSAY_LENGTH_PRESETS, MODELING_STAGES } from './constants';

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [selectedLength, setSelectedLength] = useState<EssayLengthType>('ONLINE');
  const [selectedStages, setSelectedStages] = useState<ModelingStageType[]>(['STAGE_CLASSIC']);
  const [customLength, setCustomLength] = useState<number>(1500);
  const [difficulty, setDifficulty] = useState<number>(5);
  const [result, setResult] = useState<EssayGenerationResult | null>(null);
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const toggleStage = (stageId: ModelingStageType) => {
    setSelectedStages(prev => {
      if (prev.includes(stageId)) {
        if (prev.length === 1) return prev; 
        return prev.filter(id => id !== stageId);
      } else {
        return [...prev, stageId];
      }
    });
  };

  const handleGenerate = async () => {
    if (!inputText.trim()) {
      alert('원문을 입력해주세요.');
      return;
    }
    setStatus(GenerationStatus.LOADING);
    setResult(null);
    try {
      const customRangeStr = selectedLength === 'CUSTOM' ? `${customLength - 100}~${customLength + 100}자` : undefined;
      const data = await generateEssayWithClinic(inputText, selectedLength, selectedStages, customRangeStr, difficulty);
      setResult(data);
      setStatus(GenerationStatus.SUCCESS);
    } catch (err: any) {
      alert(err.message);
      setStatus(GenerationStatus.ERROR);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  return (
    <div className="min-h-screen py-12 px-4 md:px-8 selection:bg-rose-200 font-sans pb-40 text-slate-900">
      {/* Decorative Floating Blobs */}
      <div className="fixed top-20 -left-20 w-80 h-80 bg-indigo-400/20 rounded-full blur-[100px] pointer-events-none floating-element"></div>
      <div className="fixed bottom-40 -right-20 w-96 h-96 bg-rose-400/20 rounded-full blur-[120px] pointer-events-none floating-element" style={{animationDelay: '1s'}}></div>
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-emerald-400/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        {/* Header Section */}
        <header className="glass-panel rounded-[5rem] p-12 md:p-24 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] border-white text-center relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-r from-indigo-500 via-rose-500 via-emerald-500 via-amber-500 to-indigo-500 animate-gradientBG" style={{backgroundSize: '200% 100%'}}></div>
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="inline-block px-8 py-2 bg-slate-900 text-white rounded-full text-xs font-black uppercase tracking-[0.5em] mb-4 shadow-xl">The Apex of Literary AI</span>
              <h1 className="text-6xl md:text-9xl font-black text-slate-900 tracking-tighter leading-none mb-4 group-hover:scale-[1.02] transition-transform duration-700">
                Essay Craft <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-rose-600 to-emerald-600">Pro V1</span>
              </h1>
            </div>
            
            <div className="max-w-3xl mx-auto space-y-8">
              <p className="text-slate-600 font-bold leading-relaxed font-serif italic text-xl md:text-2xl">
                "단순한 교정을 넘어, 사유의 지평을 재건하는 문학적 연금술."
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                <div className="p-4 bg-white/40 rounded-3xl border border-white/60">
                  <span className="block text-xl font-black text-indigo-600">18+</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Masters</span>
                </div>
                <div className="p-4 bg-white/40 rounded-3xl border border-white/60">
                  <span className="block text-xl font-black text-rose-600">8</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Growth Stages</span>
                </div>
                <div className="p-4 bg-white/40 rounded-3xl border border-white/60">
                  <span className="block text-xl font-black text-emerald-600">∞</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Possibilities</span>
                </div>
                <div className="p-4 bg-white/40 rounded-3xl border border-white/60">
                  <span className="block text-xl font-black text-amber-600">100%</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Authentic Art</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="space-y-16">
          {/* Section 01: Length */}
          <section className="glass-panel rounded-[4rem] p-12 md:p-16 border-white shadow-2xl space-y-12">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-rose-600 text-white rounded-[2rem] flex items-center justify-center text-3xl font-black shadow-2xl shadow-indigo-200 ring-8 ring-indigo-50">01</div>
              <div>
                <h2 className="text-4xl font-black text-slate-800 tracking-tight">집필 분량 및 형식</h2>
                <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mt-1">Select the scale of your opus</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {(Object.entries(ESSAY_LENGTH_PRESETS) as [EssayLengthType, any][]).map(([key, info]) => (
                <button 
                  key={key} 
                  onClick={() => setSelectedLength(key)} 
                  className={`p-10 rounded-[3.5rem] border-4 transition-all text-left flex flex-col justify-between h-full group relative overflow-hidden ${selectedLength === key ? 'border-indigo-500 bg-white shadow-2xl scale-[1.02]' : 'border-slate-100 bg-white/50 hover:border-slate-200 shadow-sm'}`}
                >
                  <div className="relative z-10">
                    <h3 className={`text-2xl font-black mb-2 ${selectedLength === key ? 'text-indigo-600' : 'text-slate-800'}`}>{info.label}</h3>
                    <p className="text-[11px] font-black text-slate-400 uppercase mb-6 tracking-widest">{info.range}</p>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed line-clamp-4">{info.description}</p>
                  </div>
                </button>
              ))}
              <button 
                onClick={() => setSelectedLength('CUSTOM')} 
                className={`p-10 rounded-[3.5rem] border-4 transition-all text-left flex flex-col justify-between h-full group relative overflow-hidden ${selectedLength === 'CUSTOM' ? 'border-indigo-500 bg-white shadow-2xl scale-[1.02]' : 'border-slate-100 bg-white/50 hover:border-slate-200 shadow-sm'}`}
              >
                <div className="relative z-10">
                  <h3 className={`text-2xl font-black mb-2 ${selectedLength === 'CUSTOM' ? 'text-indigo-600' : 'text-slate-800'}`}>사용자 지정</h3>
                  <p className="text-[11px] font-black text-slate-400 uppercase mb-6 tracking-widest">Dynamic Scale</p>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">자신만의 특별한 호흡을 위해 분량을 직접 조정하십시오.</p>
                </div>
              </button>
            </div>
            
            {selectedLength === 'CUSTOM' && (
              <div className="p-12 bg-indigo-50 rounded-[3.5rem] border-2 border-indigo-100 space-y-8 animate-in fade-in slide-in-from-top-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-black text-indigo-900">목표 글자수</span>
                  <span className="text-4xl font-black text-indigo-600 font-serif italic">{customLength.toLocaleString()} 자</span>
                </div>
                <input 
                  type="range" 
                  min="500" 
                  max="5000" 
                  step="100" 
                  value={customLength} 
                  onChange={(e) => setCustomLength(parseInt(e.target.value))} 
                  className="w-full h-4 bg-indigo-200 rounded-full appearance-none cursor-pointer accent-indigo-600" 
                />
                <div className="flex justify-between text-[10px] font-black text-indigo-300 uppercase tracking-widest px-2">
                  <span>Short Essay</span>
                  <span>Standard</span>
                  <span>Full Opus</span>
                </div>
              </div>
            )}
          </section>

          {/* Section 02: Modeling Stages */}
          <section className="glass-panel rounded-[4rem] p-12 md:p-16 border-white shadow-2xl space-y-12">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-600 to-teal-600 text-white rounded-[2rem] flex items-center justify-center text-3xl font-black shadow-2xl shadow-emerald-200 ring-8 ring-emerald-50">02</div>
              <div>
                <h2 className="text-4xl font-black text-slate-800 tracking-tight">사유의 중력장 중첩 선택</h2>
                <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mt-1">Layer the soul of your writing</p>
              </div>
            </div>

            {/* Philosophy Box */}
            <div className="relative p-12 md:p-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-[4rem] overflow-hidden text-center space-y-10 group shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              <div className="relative z-10 space-y-8">
                <span className="inline-block px-6 py-1 border border-white/20 rounded-full text-[10px] font-black uppercase tracking-[0.6em] text-white/50 mb-4">Core Philosophy</span>
                <h3 className="text-3xl md:text-4xl font-black text-white font-serif italic tracking-tighter leading-tight">중첩 선택의 본질</h3>
                <div className="space-y-6 text-xl md:text-2xl text-slate-300 font-serif leading-relaxed max-w-4xl mx-auto">
                  <p>중첩 선택은 <span className="text-white font-black border-b-2 border-rose-500">“장르를 섞는다”</span>는 의미가 아닙니다.</p>
                  <p>그것은 시가 생성되는 실제 사고의 경로를 복원하는 일입니다.</p>
                  <div className="h-px w-24 bg-white/10 mx-auto my-8"></div>
                  <div className="space-y-4 text-slate-400">
                    <p className="hover:text-indigo-300 transition-colors">철학적 질문 위에 서정이 얹힐 수 있고</p>
                    <p className="hover:text-rose-300 transition-colors">존재의 고독 속에서 시대 비평이 솟아날 수 있으며</p>
                    <p className="hover:text-emerald-300 transition-colors">지적인 문체 안에 고백과 침묵이 공존할 수 있습니다</p>
                  </div>
                  <p className="text-white font-black text-2xl md:text-3xl leading-tight pt-8">이 모든 것이 하나의 시 안에서 동시에 일어나는 것이<br/><span className="text-indigo-400">중첩 선택의 출발점</span>입니다.</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {(Object.entries(MODELING_STAGES) as [ModelingStageType, any][]).map(([key, stage]) => {
                const isActive = selectedStages.includes(key);
                return (
                  <button 
                    key={key} 
                    onClick={() => toggleStage(key)} 
                    className={`p-12 rounded-[4.5rem] border-4 transition-all text-center flex flex-col gap-6 relative overflow-hidden group h-full ${isActive ? `stage-active-${stage.color} scale-[1.05]` : 'border-slate-50 bg-white/60 hover:border-slate-100 shadow-sm'}`}
                  >
                    <div className="space-y-2 relative z-10">
                      <span className={`text-[11px] font-black uppercase tracking-[0.2em] block ${isActive ? `text-${stage.color}-600` : 'text-slate-300'}`}>{stage.subtitle}</span>
                      <h3 className={`text-2xl font-black transition-colors ${isActive ? 'text-slate-900' : 'text-slate-400'}`}>{stage.title}</h3>
                    </div>
                    <p className="text-xs text-slate-500 font-bold leading-relaxed">{stage.description}</p>
                    <p className={`text-sm font-black italic px-4 py-2 rounded-2xl ${isActive ? `bg-${stage.color}-100/50 text-${stage.color}-700` : 'text-slate-300'}`}>{stage.question}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Section 03: Difficulty */}
          <section className="glass-panel rounded-[4rem] p-12 md:p-16 border-white shadow-2xl space-y-12">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-gradient-to-br from-violet-600 to-purple-600 text-white rounded-[2rem] flex items-center justify-center text-3xl font-black shadow-2xl ring-8 ring-violet-50">03</div>
              <div>
                <h2 className="text-4xl font-black text-slate-800 tracking-tight">수필의 난이도 설정</h2>
                <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mt-1">Set the difficulty level</p>
              </div>
            </div>
            
            <div className="p-12 bg-violet-50 rounded-[3.5rem] border-2 border-violet-100 space-y-8 animate-in fade-in slide-in-from-top-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-black text-violet-900">난이도 레벨</span>
                <span className="text-4xl font-black text-violet-600 font-serif italic">Level {difficulty}</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="10" 
                step="1" 
                value={difficulty} 
                onChange={(e) => setDifficulty(parseInt(e.target.value))} 
                className="w-full h-4 bg-violet-200 rounded-full appearance-none cursor-pointer accent-violet-600" 
              />
              <div className="flex justify-between text-[10px] font-black text-violet-400 uppercase tracking-widest px-2">
                <span>Easy (일상어)</span>
                <span>Normal (대중적)</span>
                <span>Hard (전문적/철학적)</span>
              </div>
            </div>
          </section>

          {/* Section 04: Input */}
          <section className="glass-panel rounded-[4rem] p-12 md:p-16 border-white shadow-2xl space-y-12">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-gradient-to-br from-slate-800 to-slate-950 text-white rounded-[2rem] flex items-center justify-center text-3xl font-black shadow-2xl ring-8 ring-slate-100">04</div>
              <div>
                <h2 className="text-4xl font-black text-slate-800 tracking-tight">당신의 사유를 투입하십시오</h2>
                <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mt-1">Provide the raw soul of your text</p>
              </div>
            </div>
            <textarea
              className="w-full min-h-[500px] p-12 text-2xl border-4 border-slate-100 rounded-[4rem] bg-white/80 focus:border-indigo-500 focus:bg-white transition-all outline-none font-serif leading-relaxed text-slate-900 shadow-inner custom-scrollbar relative"
              placeholder="여기에 당신의 초고를 자유롭게 입력하십시오..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <button 
              onClick={handleGenerate} 
              disabled={status === GenerationStatus.LOADING} 
              className="w-full bg-slate-950 text-white py-12 rounded-[4rem] font-black text-4xl shadow-2xl active:scale-[0.98] transition-all disabled:opacity-50"
            >
              {status === GenerationStatus.LOADING ? "🔍 거장들의 사유 연산 및 정밀 진단 중..." : "🎨 수필 마스터 엔진 가동"}
            </button>
          </section>

          {/* Result Section */}
          {status === GenerationStatus.SUCCESS && result && (
            <div className="space-y-48 py-24 animate-in fade-in duration-1000">
              
              {/* MASTER INDEX Section */}
              <section className="glass-panel rounded-[6rem] p-12 md:p-24 border-rose-100 shadow-[0_50px_100px_rgba(0,0,0,0.1)]">
                 <div className="flex flex-col lg:flex-row items-stretch gap-12 mb-24">
                    <div className="lg:w-1/4 flex flex-col items-center justify-center p-8 bg-slate-950 text-white rounded-[4rem] shadow-2xl border-t-8 border-rose-600">
                      <span className="text-[12px] font-black uppercase tracking-[0.4em] text-slate-500 mb-4">Master Index</span>
                      <div className="flex items-baseline gap-3">
                        <span className="text-7xl md:text-8xl font-black font-serif leading-none tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-white to-slate-400">{result.clinic.originalScore}</span>
                        <span className="text-3xl md:text-4xl font-black text-rose-500 opacity-90 italic">/ 10.0</span>
                      </div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-6">Literary Maturity</p>
                    </div>
                    <div className="lg:w-3/4 space-y-8 py-4">
                      <div className="space-y-4">
                        <span className="px-6 py-2 bg-indigo-100 text-indigo-700 rounded-full text-[10px] font-black uppercase tracking-[0.3em] inline-block">Professional Diagnosis</span>
                        <p className="text-2xl md:text-3xl text-slate-800 font-serif italic leading-[1.5] border-l-[12px] border-rose-600 pl-8 py-2">
                          {result.clinic.summary}
                        </p>
                      </div>
                      <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                         <p className="text-lg text-slate-600 font-serif italic leading-relaxed">"{result.clinic.philosophicalInsight}"</p>
                      </div>
                    </div>
                 </div>

                 {/* STAGE DIAGNOSIS */}
                 <div className="space-y-12">
                    <div className="flex items-center gap-6">
                       <h3 className="text-3xl font-black text-slate-900 tracking-tighter uppercase tracking-[0.2em]">Structural Surgery Report</h3>
                       <div className="h-px flex-grow bg-slate-200"></div>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                      {result.clinic.structuralAnalysis.map((step, idx) => (
                        <div key={idx} className="p-12 bg-white/70 rounded-[5rem] border-2 border-slate-50 shadow-sm flex flex-col hover:shadow-xl transition-all">
                           <div className="flex justify-between items-center mb-8">
                             <h4 className="px-10 py-3 bg-slate-950 text-white rounded-full font-black text-sm uppercase tracking-[0.4em]">{step.stage}단계 진단</h4>
                             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{step.logic}</span>
                           </div>
                           <div className="space-y-10 flex-grow">
                              <div className="p-10 bg-rose-50/50 rounded-[3rem] border-l-[12px] border-rose-500">
                                <span className="text-[11px] font-black text-rose-600 uppercase block mb-3 tracking-widest">Surgical Analysis</span>
                                <p className="text-2xl font-bold text-slate-900 font-sans italic leading-relaxed">{step.diagnosis}</p>
                                <div className="mt-6 pt-6 border-t border-rose-200/50">
                                  <span className="text-[11px] font-black text-rose-500 uppercase block mb-2 tracking-widest">Specific Feedback</span>
                                  <p className="text-lg text-slate-700 font-medium leading-relaxed">{step.feedback}</p>
                                </div>
                              </div>
                              <div className="space-y-4">
                                <div className="flex justify-between items-end pl-4 pr-2">
                                  <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest block">Reconstructed Fragment</span>
                                  <button onClick={() => handleCopy(step.structuredFragment, `frag-${idx}`)} className="text-xs font-bold text-indigo-500 hover:text-indigo-700 transition-colors flex items-center gap-1">
                                    {copiedId === `frag-${idx}` ? '✓ Copied' : '📋 Copy'}
                                  </button>
                                </div>
                                <div className="p-10 bg-indigo-950 text-indigo-50 border-4 border-white rounded-[3.5rem] text-xl font-serif leading-[1.8] shadow-2xl italic tracking-tight">
                                  {step.structuredFragment}
                                </div>
                              </div>
                           </div>
                        </div>
                      ))}
                    </div>
                 </div>
              </section>

              {/* Polish Details - READABILITY OPTIMIZED */}
              <section className="space-y-24">
                 <div className="text-center space-y-8">
                    <div className="flex justify-center flex-wrap gap-4">
                      {selectedStages.map(id => (
                        <span key={id} className={`px-8 py-3 bg-${MODELING_STAGES[id].color}-600 text-white rounded-full text-[11px] font-black uppercase tracking-[0.3em] shadow-lg shadow-${MODELING_STAGES[id].color}-200`}>
                          {MODELING_STAGES[id].title}
                        </span>
                      ))}
                    </div>
                    <h2 className="text-6xl md:text-7xl font-black text-slate-900 tracking-tighter italic font-serif">Precision Polishing</h2>
                    <p className="text-xl text-slate-500 font-serif italic max-w-4xl mx-auto border-t border-slate-200 pt-8 mt-8">정확히 18인의 거장들이 개입하여 문장의 질적 도약을 완성했습니다.</p>
                 </div>
                 
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    {result.clinic.precisionPolishing.map((p, idx) => (
                      <div key={idx} className="p-10 md:p-14 bg-white rounded-[4rem] border-2 border-slate-100 flex flex-col gap-8 shadow-xl hover:shadow-2xl transition-all group overflow-hidden relative">
                        <div className="flex justify-between items-center">
                          <span className="px-6 py-2 bg-slate-950 text-white rounded-full text-[10px] font-black uppercase tracking-[0.3em] shadow-md relative z-10 italic">
                            {p.modelEssayist}
                          </span>
                          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest relative z-10">{p.modelLogic}</span>
                        </div>
                        <div className="space-y-6 relative z-10">
                          {/* Target sentence: Slightly darker for better visibility while keeping strike-through feel */}
                          <p className="text-sm md:text-base text-slate-400 line-through font-serif italic font-medium">{p.target}</p>
                          
                          {/* Refined sentence: High contrast for max readability */}
                          <p className="text-xl md:text-2xl text-slate-950 font-black font-serif leading-[1.6] group-hover:text-indigo-700 transition-colors duration-500 border-l-8 border-indigo-600 pl-6">
                            {p.refined}
                          </p>

                          {/* Nuance box: High contrast text against a slightly deeper background */}
                          <div className="p-8 bg-indigo-50/60 rounded-[2.5rem] border-l-4 border-indigo-400 shadow-inner">
                             <p className="text-[13px] md:text-[15px] text-indigo-950 font-bold italic leading-relaxed">
                               {p.nuance}
                             </p>
                          </div>
                        </div>
                      </div>
                    ))}
                 </div>
              </section>

              {/* Masterpiece Container */}
              <section className="space-y-24">
                 {/* 1차 구조적 재건 원고 */}
                 <div className="paper-texture rounded-[6rem] shadow-2xl overflow-hidden text-slate-900 border-8 border-slate-200 relative group">
                    <div className="px-12 py-16 flex flex-col items-center border-b border-slate-200 bg-slate-50 relative">
                       <span className="inline-block px-6 py-2 bg-slate-800 text-white rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-4">Phase 1</span>
                       <h3 className="text-4xl md:text-5xl font-black italic font-serif tracking-tighter">1차 구조적 재건 원고</h3>
                       <p className="text-slate-500 mt-4 font-medium">거장들의 진단을 바탕으로 뼈대를 다시 세운 수필입니다.</p>
                       <button 
                         onClick={() => handleCopy(result.structuredEssay, 'phase1')} 
                         className={`absolute bottom-8 right-12 px-6 py-3 rounded-full font-black text-sm uppercase tracking-widest transition-all ${copiedId === 'phase1' ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}`}
                       >
                         {copiedId === 'phase1' ? '✓ Copied' : '📋 Copy'}
                       </button>
                    </div>
                    <div className="p-12 md:p-24 bg-white font-serif text-lg md:text-xl leading-[2.0] whitespace-pre-wrap">
                      {result.structuredEssay}
                    </div>
                 </div>

                 {/* 최종 마스터피스 원고 */}
                 <div className="paper-texture rounded-[8rem] shadow-[0_80px_150px_-30px_rgba(0,0,0,0.6)] overflow-hidden text-white border-[24px] border-slate-950 ring-[48px] ring-white relative group">
                    <div className="px-16 py-24 md:px-24 md:py-32 flex flex-col xl:flex-row justify-between items-center border-b border-white/10 gap-16 bg-black/40 backdrop-blur-md">
                       <div className="text-center xl:text-left space-y-6">
                         <span className="inline-block px-8 py-2 bg-rose-600 rounded-full text-[11px] font-black uppercase tracking-[0.5em] animate-pulse">Phase 2: Final Manuscript V1.0</span>
                         <h2 className="text-6xl md:text-7xl font-black italic font-serif tracking-tighter leading-none mb-4">2차 정밀 교정 원고</h2>
                         <div className="flex flex-wrap gap-3 justify-center xl:justify-start">
                            {selectedStages.map(id => (
                              <span key={id} className="text-[12px] font-black uppercase tracking-[0.2em] text-white/60 px-6 py-2 border border-white/20 rounded-full bg-white/5">
                                {MODELING_STAGES[id].subtitle}
                              </span>
                            ))}
                         </div>
                       </div>
                       <button 
                         onClick={() => handleCopy(result.finalPolishedEssay, 'phase2')} 
                         className={`px-24 py-10 rounded-full font-black text-2xl uppercase tracking-[0.5em] shadow-[0_30px_60px_-15px_rgba(99,102,241,0.6)] transition-all ${copiedId === 'phase2' ? 'bg-emerald-500 scale-95' : 'bg-indigo-600 hover:bg-indigo-500 hover:scale-105'} active:scale-90`}
                       >
                         {copiedId === 'phase2' ? 'Copied' : 'Manuscript Copy'}
                       </button>
                    </div>
                    <div className="p-16 md:p-32 lg:p-48 bg-white text-slate-900 font-serif text-xl md:text-2xl lg:text-3xl leading-[2.2] whitespace-pre-wrap italic text-center selection:bg-rose-100 font-medium tracking-tight">
                     {result.finalPolishedEssay}
                    </div>
                    <div className="bg-slate-50 p-24 md:p-32 text-center border-t border-slate-200 relative">
                       <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white rounded-full flex items-center justify-center text-4xl shadow-xl border-8 border-slate-50">🖋️</div>
                       <p className="text-[12px] font-black uppercase tracking-[2em] text-slate-300 mb-12">Ultimate Resonance</p>
                       <p className="text-xl md:text-3xl font-black font-serif italic text-slate-900 leading-[1.8] max-w-6xl mx-auto px-4 md:px-0">"{result.clinic.philosophicalInsight}"</p>
                    </div>
                 </div>
              </section>
            </div>
          )}
        </div>

        <footer className="pt-32 pb-40 text-center opacity-40 hover:opacity-100 transition-all duration-700">
          <div className="flex justify-center gap-12 mb-12">
             <div className="w-12 h-1 bg-indigo-600 rounded-full"></div>
             <div className="w-12 h-1 bg-rose-600 rounded-full"></div>
             <div className="w-12 h-1 bg-emerald-600 rounded-full"></div>
          </div>
          <p className="font-serif italic text-slate-500 text-3xl leading-loose">
            Designed & Developed by <br/>
            <span className="text-slate-950 font-black not-italic border-b-[12px] border-indigo-500/10 px-8 text-5xl block mt-6 uppercase tracking-tighter hover:bg-indigo-50 transition-colors rounded-3xl">Shinbok Ko</span>
          </p>
          <p className="text-[10px] font-black uppercase tracking-[1em] text-slate-300 mt-12">All Rights Reserved • Literary AI Synthesis Engine</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
