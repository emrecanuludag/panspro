
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  FileText, 
  Calculator, 
  User, 
  Calendar, 
  ChevronRight, 
  RotateCcw, 
  Download,
  Activity,
  AlertCircle,
  CheckCircle2,
  Trash2,
  Printer,
  Loader2,
  Sparkles
} from 'lucide-react';
import { CategoryKey, AssessmentData } from './types';
import { CATEGORIES, PANSS_DATA, SCORE_LABELS } from './constants';
import { GoogleGenAI } from "@google/genai";

// @ts-ignore
declare const html2pdf: any;

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CategoryKey>('P');
  const [patientName, setPatientName] = useState('');
  const [assessmentDate, setAssessmentDate] = useState(new Date().toISOString().split('T')[0]);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const reportRef = useRef<HTMLDivElement>(null);

  // Sekme değişiminde sayfayı en yukarı atar
  const changeTab = (tab: CategoryKey) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScoreChange = (questionId: string, value: number) => {
    setScores(prev => ({ ...prev, [questionId]: value }));
  };

  const calculateTotals = useMemo(() => {
    const pTotal = PANSS_DATA.filter(q => q.category === 'P').reduce((sum, q) => sum + (scores[q.id] || 0), 0);
    const nTotal = PANSS_DATA.filter(q => q.category === 'N').reduce((sum, q) => sum + (scores[q.id] || 0), 0);
    const gTotal = PANSS_DATA.filter(q => q.category === 'G').reduce((sum, q) => sum + (scores[q.id] || 0), 0);
    const total = pTotal + nTotal + gTotal;
    const answeredCount = Object.keys(scores).length;
    const isComplete = answeredCount === PANSS_DATA.length;

    return { pTotal, nTotal, gTotal, total, answeredCount, isComplete };
  }, [scores]);

  const filteredQuestions = useMemo(() => 
    PANSS_DATA.filter(q => q.category === activeTab),
  [activeTab]);

  const resetForm = () => {
    if (confirm('Tüm verileri silmek istediğinizden emin misiniz?')) {
      setScores({});
      setPatientName('');
      setShowResults(false);
      setAiAnalysis(null);
      setActiveTab('P');
    }
  };

  const handleAIAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `
        Sen uzman bir psikiyatristsin. Bir hastanın PANSS (Pozitif ve Negatif Sendrom Ölçeği) sonuçlarını değerlendiriyorsun.
        
        Hasta Bilgileri:
        - İsim: ${patientName || 'Belirtilmedi'}
        - Pozitif Belirtiler Toplamı (P): ${calculateTotals.pTotal}
        - Negatif Belirtiler Toplamı (N): ${calculateTotals.nTotal}
        - Genel Psikopatoloji Toplamı (G): ${calculateTotals.gTotal}
        - Toplam PANSS Puanı: ${calculateTotals.total}
        
        Detaylı Puanlar:
        ${PANSS_DATA.map(q => `${q.id} (${q.title}): ${scores[q.id] || 1}`).join('\n')}
        
        Lütfen bu sonuçları klinik olarak yorumla. 
        1. Belirtilerin ağırlığı hakkında bilgi ver.
        2. Pozitif ve Negatif belirtiler arasındaki dengeyi yorumla.
        3. Klinik önerilerde bulun.
        
        Yanıtını profesyonel bir dille, Türkçe olarak ver.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
      });

      setAiAnalysis(response.text || 'Analiz oluşturulamadı.');
    } catch (error) {
      console.error('AI Analysis error:', error);
      setAiAnalysis('Analiz sırasında bir hata oluştu.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (!reportRef.current) return;
    
    setIsGeneratingPdf(true);
    
    const element = reportRef.current.cloneNode(true) as HTMLElement;
    
    // PDF görünümü için stilleri zorla uygula
    element.style.backgroundColor = 'white';
    element.style.color = 'black';
    element.style.padding = '10mm'; // Sayfa içindeki güvenli boşluk
    element.style.margin = '0';
    element.style.boxShadow = 'none';
    element.style.border = 'none';
    element.style.borderRadius = '0';
    element.style.width = '100%';
    element.style.position = 'relative';
    element.style.top = '0';
    
    element.querySelectorAll('.bg-slate-900, .bg-slate-800, .bg-slate-950, .bg-slate-800\\/50').forEach((el: any) => {
      el.style.backgroundColor = '#f8fafc';
      el.style.borderColor = '#e2e8f0';
    });
    element.querySelectorAll('.text-slate-100, .text-white, .text-blue-400, .text-purple-400').forEach((el: any) => {
      el.style.color = '#0f172a';
    });
    element.querySelectorAll('.text-slate-300, .text-slate-400, .text-slate-500').forEach((el: any) => {
      el.style.color = '#475569';
    });
    element.querySelectorAll('.border-slate-800, .border-slate-700').forEach((el: any) => {
      el.style.borderColor = '#e2e8f0';
    });

    const opt = {
      margin: 0,
      filename: `PANSS_Raporu_${patientName.replace(/\s+/g, '_') || 'Adsiz'}_${assessmentDate}.pdf`,
      image: { type: 'jpeg', quality: 1.0 },
      html2canvas: { 
        scale: 2, 
        useCORS: true, 
        logging: false,
        backgroundColor: '#ffffff',
        y: 0,
        scrollY: 0
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    try {
      // @ts-ignore
      await html2pdf().set(opt).from(element).save();
    } catch (err) {
      console.error('PDF error:', err);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6 no-print">
            <div>
              <h1 className="text-3xl font-bold text-blue-400">Değerlendirme Raporu</h1>
              <p className="text-slate-400 mt-1">Pozitif ve Negatif Sendrom Ölçeği (PANSS)</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setShowResults(false)}
                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg transition-colors text-sm font-medium"
              >
                <RotateCcw size={18} />
                Düzenle
              </button>
            </div>
          </header>

          <div ref={reportRef} className="print-container space-y-8 bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl text-slate-100">
            <div className="flex justify-between items-start border-b border-slate-800 pb-6">
              <div>
                <h2 className="text-2xl font-bold text-blue-400">PANSS KLİNİK RAPORU</h2>
                <p className="text-slate-500 text-sm mt-1">Oluşturulma: {new Date().toLocaleDateString('tr-TR')}</p>
              </div>
              <div className="text-right">
                <div className="text-xl font-black text-white tracking-tighter">PANSS<span className="text-blue-500">Pro</span></div>
                <div className="text-[10px] text-blue-400/80 font-medium tracking-widest mt-0.5">psikiyatri.pro</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl">
                <h3 className="text-slate-400 text-xs font-bold uppercase mb-4">Hasta & Görüşme</h3>
                <div className="space-y-3">
                  <div className="flex justify-between border-b border-slate-700 pb-2">
                    <span className="text-slate-500">Hasta Adı:</span>
                    <span className="font-bold">{patientName || 'Belirtilmedi'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Değerlendirme Tarihi:</span>
                    <span className="font-bold">{assessmentDate}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-2xl text-center">
                  <div className="text-blue-400 text-[10px] font-black uppercase mb-1">Pozitif (P)</div>
                  <div className="text-3xl font-black text-white">{calculateTotals.pTotal}</div>
                </div>
                <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-2xl text-center">
                  <div className="text-emerald-400 text-[10px] font-black uppercase mb-1">Negatif (N)</div>
                  <div className="text-3xl font-black text-white">{calculateTotals.nTotal}</div>
                </div>
                <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-2xl text-center">
                  <div className="text-amber-400 text-[10px] font-black uppercase mb-1">Genel (G)</div>
                  <div className="text-3xl font-black text-white">{calculateTotals.gTotal}</div>
                </div>
                <div className="bg-purple-500/10 border border-purple-500/20 p-4 rounded-2xl text-center">
                  <div className="text-purple-400 text-[10px] font-black uppercase mb-1">TOPLAM</div>
                  <div className="text-3xl font-black text-white">{calculateTotals.total}</div>
                </div>
              </div>
            </div>

            {aiAnalysis && (
              <div className="space-y-4 pt-4 border-t border-slate-800">
                <h3 className="font-bold text-lg border-l-4 border-purple-500 pl-3 text-white flex items-center gap-2">
                  <Sparkles size={18} className="text-purple-400" />
                  AI Klinik Analizi
                </h3>
                <div className="bg-slate-800/30 border border-slate-700/50 p-6 rounded-2xl">
                  <div className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap mb-4">
                    {aiAnalysis}
                  </div>
                  <div className="border-t border-slate-700/50 pt-3">
                    <p className="text-[10px] text-amber-500/70 italic font-medium leading-relaxed">
                      * Bu bilgiler yapay zekayla üretilmiş olup test niteliğindedir. Klinik değerlendirme hekimin görevindedir. Tanı ve tedavi süreçlerinde yalnızca uzman bir hekimin görüşü esas alınmalıdır.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-4">
              <h3 className="font-bold text-lg border-l-4 border-blue-500 pl-3 text-white">Madde Detayları</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 border-t border-slate-800 pt-4">
                {PANSS_DATA.map((q) => (
                  <div key={q.id} className="flex items-center justify-between py-2 border-b border-slate-800/50 text-sm">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-blue-400 min-w-[24px]">{q.id}</span>
                      <span className="text-slate-300">{q.title}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-slate-500 font-medium uppercase">{SCORE_LABELS[scores[q.id] || 1]}</span>
                      <span className="font-black text-lg w-6 text-right text-white">{scores[q.id] || 1}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pb-12 no-print">
            {!aiAnalysis && (
              <button 
                disabled={isAnalyzing}
                onClick={handleAIAnalysis}
                className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-500 disabled:bg-purple-800 px-8 py-4 rounded-2xl font-bold shadow-xl transition-all min-w-[200px]"
              >
                {isAnalyzing ? <><Loader2 className="animate-spin" size={20} /> ANALİZ EDİLİYOR...</> : <><Sparkles size={20} /> AI ANALİZİ OLUŞTUR</>}
              </button>
            )}
            
            <button 
              disabled={isGeneratingPdf}
              onClick={handleDownloadPDF}
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 px-8 py-4 rounded-2xl font-bold shadow-xl transition-all min-w-[200px]"
            >
              {isGeneratingPdf ? <><Loader2 className="animate-spin" size={20} /> İNDİRİLİYOR...</> : <><Download size={20} /> PDF OLARAK İNDİR</>}
            </button>
            <button 
              onClick={() => window.print()}
              className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 px-8 py-4 rounded-2xl font-bold transition-all"
            >
              <Printer size={20} />
              YAZDIR
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-24">
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-xl"><Activity className="text-white" size={24} /></div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Psikiyatri<span className="text-blue-500">Pro</span></h1>
              <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">PANSS Ölçeği</p>
            </div>
          </div>
          <button onClick={resetForm} className="p-2 text-slate-500 hover:text-red-400 transition-colors"><Trash2 size={20} /></button>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto p-4 md:p-8 space-y-8">
        <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl">
          <div className="flex items-center gap-2 mb-6 text-blue-400 font-semibold">
            <User size={18} /><h2 className="tracking-widest text-sm font-black">HASTA BİLGİLERİ</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Hasta İsmi (Opsiyonel)</label>
              <input type="text" value={patientName} onChange={(e) => setPatientName(e.target.value)} placeholder="Örn: Ahmet Yılmaz" className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 transition-all text-slate-200" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Değerlendirme Tarihi</label>
              <input type="date" value={assessmentDate} onChange={(e) => setAssessmentDate(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 transition-all text-slate-200" />
            </div>
          </div>
        </section>

        <div className="bg-slate-900 p-1.5 rounded-2xl border border-slate-800 flex gap-1.5 sticky top-20 z-40 shadow-2xl">
          {CATEGORIES.map((cat) => (
            <button key={cat.key} onClick={() => changeTab(cat.key)} className={`flex-1 py-3.5 rounded-xl text-xs font-black tracking-widest transition-all ${activeTab === cat.key ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50'}`}>
              <span className="hidden md:inline">{cat.label}</span><span className="md:hidden">{cat.key}</span>
            </button>
          ))}
        </div>

        <div className="space-y-8">
          {filteredQuestions.map((q) => (
            <div key={q.id} className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl transition-all hover:border-slate-700">
              <div className="p-6 md:p-8 border-b border-slate-800 bg-slate-800/20">
                <div className="flex items-start gap-4 mb-4">
                  <span className="bg-blue-600 text-[10px] font-black px-3 py-1 rounded-full shrink-0 mt-1">{q.id}</span>
                  <h3 className="text-xl md:text-2xl font-black text-slate-100">{q.title}</h3>
                </div>
                <p className="text-slate-400 text-sm md:text-base leading-relaxed font-medium">{q.definition}</p>
              </div>
              <div className="p-4 md:p-8 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {q.options.map((opt) => (
                  <button key={opt.value} onClick={() => handleScoreChange(q.id, opt.value)} className={`group relative p-4 rounded-2xl border-2 flex flex-col items-center justify-center transition-all duration-300 ${scores[q.id] === opt.value ? 'bg-blue-600 border-blue-400 text-white scale-105 shadow-blue-500/20 shadow-xl' : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-slate-600 hover:bg-slate-900'}`}>
                    <span className="text-2xl font-black mb-1">{opt.value}</span>
                    <span className="text-[9px] font-black text-center uppercase leading-tight tracking-tighter">{opt.label}</span>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-56 p-3 bg-slate-800 text-[11px] text-slate-200 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-300 z-50 shadow-2xl border border-slate-700 text-center leading-relaxed font-medium">
                      {opt.description}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-800"></div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="pb-10">
          {!calculateTotals.isComplete ? (
            <div className="bg-amber-500/5 border border-amber-500/20 p-5 rounded-2xl flex items-center gap-4 text-amber-500/80 animate-pulse">
              <AlertCircle size={24} />
              <div className="text-sm font-bold uppercase tracking-tight">Henüz tüm sorular yanıtlanmadı ({calculateTotals.answeredCount} / {PANSS_DATA.length}).</div>
            </div>
          ) : (
            <div className="bg-emerald-500/5 border border-emerald-500/20 p-5 rounded-2xl flex items-center gap-4 text-emerald-500">
              <CheckCircle2 size={24} /><div className="text-sm font-bold uppercase tracking-tight">Değerlendirme tamamlandı.</div>
            </div>
          )}
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-slate-950/80 backdrop-blur-2xl border-t border-slate-800 p-5 z-50">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-6">
          <div className="flex gap-6 md:gap-12 items-center">
            <div className="hidden sm:block">
              <div className="text-[9px] uppercase font-black text-slate-500 tracking-widest mb-1">İlerleme</div>
              <div className="text-xl font-black">{calculateTotals.answeredCount} <span className="text-slate-600 text-sm">/ {PANSS_DATA.length}</span></div>
            </div>
            <div className="h-10 w-[1px] bg-slate-800 hidden sm:block"></div>
            <div>
              <div className="text-[9px] uppercase font-black text-slate-500 tracking-widest mb-1">Puan Toplamı</div>
              <div className="text-xl font-black text-blue-500">{calculateTotals.total}</div>
            </div>
          </div>
          <button disabled={!calculateTotals.isComplete} onClick={() => setShowResults(true)} className={`flex items-center gap-3 px-10 py-4 rounded-2xl font-black transition-all shadow-2xl tracking-widest text-sm ${calculateTotals.isComplete ? 'bg-blue-600 hover:bg-blue-500 text-white cursor-pointer hover:scale-105 active:scale-95' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}>
            <Calculator size={20} />HESAPLA & RAPORLA
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
