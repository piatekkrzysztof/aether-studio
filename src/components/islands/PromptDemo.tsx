// PromptDemo.tsx — React Island (client:visible)
// Demonstrates: React hooks, state management, async UI, islands architecture
import { useState, useCallback } from 'react';

type Phase = 'idle' | 'loading' | 'done';

interface BrandResult {
  name: string;
  tagline: string;
  palette: { hex: string; name: string }[];
  display: string;
  ui: string;
  concept: string;
  industry: string;
}

const PRESETS = [
  {
    label: 'Luxury Wellness',
    prompt: 'Minimal luxury skincare brand — muted earth tones, editorial photography, inspired by Aesop and Bottega Veneta. Premium, tactile, quiet confidence.',
    result: {
      name: 'Altara', tagline: 'Ritual over routine.',
      palette: [
        { hex: '#C8B89A', name: 'Warm Sand' }, { hex: '#8B7355', name: 'Umber' },
        { hex: '#E8E0D4', name: 'Parchment' }, { hex: '#3D3228', name: 'Dark Roast' },
        { hex: '#F5F0EA', name: 'Alabaster' },
      ],
      display: 'Cormorant Garamond', ui: 'DM Sans', concept: 'A wordmark using fine-weight Cormorant with generous letter-spacing. An abstract botanical mark — a single leaf reduced to two intersecting curves.',
      industry: 'Beauty & Wellness',
    },
  },
  {
    label: 'FinTech Startup',
    prompt: 'FinTech startup for architects and creatives — trust meets innovation, structured precision, deep navy + electric blue palette, geometric type.',
    result: {
      name: 'Vaultis', tagline: 'Capital, structured.',
      palette: [
        { hex: '#0D1B3E', name: 'Midnight' }, { hex: '#1E4FD8', name: 'Electric' },
        { hex: '#C4D0F5', name: 'Blueprint' }, { hex: '#F0F4FF', name: 'Cloud' },
        { hex: '#D4A843', name: 'Gold' },
      ],
      display: 'Fraunces', ui: 'Inter', concept: 'A monogram mark using a bold V with an internal structural grid, suggesting both vault security and architectural precision. Clean geometric sans wordmark.',
      industry: 'Financial Technology',
    },
  },
  {
    label: 'Creative Agency',
    prompt: 'Bold editorial creative agency — brutalist meets refined, black + electric yellow + blood orange, unapologetically strong. For studios that make statements.',
    result: {
      name: 'Forma', tagline: 'Make it matter.',
      palette: [
        { hex: '#0A0A0A', name: 'Black' }, { hex: '#E8D400', name: 'Electric' },
        { hex: '#CC3300', name: 'Signal' }, { hex: '#F5F5F0', name: 'Off-White' },
        { hex: '#6B6B6B', name: 'Concrete' },
      ],
      display: 'Editorial New', ui: 'Neue Haas Grotesk', concept: 'The logomark is a bold F constructed from two rectangles — one black, one yellow — overlapping at a precise offset. Unapologetically geometric, immediately ownable.',
      industry: 'Creative Services',
    },
  },
  {
    label: 'Organic Food',
    prompt: 'Artisanal organic food brand — East African farm story, sustainable, warm soil and harvest colours, honest and tactile, B-Corp values.',
    result: {
      name: 'Hesta', tagline: 'Grown with intention.',
      palette: [
        { hex: '#4A6741', name: 'Forest' }, { hex: '#C4A25A', name: 'Harvest' },
        { hex: '#8B5A2B', name: 'Soil' },  { hex: '#F2EBD9', name: 'Cream' },
        { hex: '#2C3E1F', name: 'Deep Grove' },
      ],
      display: 'Playfair Display', ui: 'Source Sans', concept: 'A circular badge mark enclosing a hand-drawn grain stalk — imperfect by design. The wordmark uses a warm serif with slightly irregular baseline, evoking artisan hand-lettering.',
      industry: 'Food & Agriculture',
    },
  },
];

const LOADING_STAGES = [
  'Parsing brand intent…',
  'Curating visual direction…',
  'Synthesising identity system…',
];

export default function PromptDemo() {
  const [prompt, setPrompt]         = useState('');
  const [phase, setPhase]           = useState<Phase>('idle');
  const [stage, setStage]           = useState(0);
  const [result, setResult]         = useState<BrandResult | null>(null);
  const [activePreset, setPreset]   = useState<number | null>(null);

  const selectPreset = (i: number) => {
    setPreset(i);
    setPrompt(PRESETS[i].prompt);
    setResult(null);
    setPhase('idle');
  };

  const generate = useCallback(async () => {
    if (!prompt.trim()) return;
    setPhase('loading');
    setResult(null);

    // Stage 0
    setStage(0);
    await new Promise(r => setTimeout(r, 900));
    setStage(1);
    await new Promise(r => setTimeout(r, 1000));
    setStage(2);
    await new Promise(r => setTimeout(r, 800));

    // Pick result
    const found = PRESETS.findIndex(p => p.label === PRESETS[activePreset ?? 0]?.label);
    const out = activePreset !== null ? PRESETS[activePreset].result : PRESETS[0].result;
    setResult(out);
    setPhase('done');
  }, [prompt, activePreset]);

  const reset = () => { setPhase('idle'); setResult(null); setPrompt(''); setPreset(null); };

  return (
    <div style={{ fontFamily: 'DM Sans, sans-serif' }}>

      {/* Preset pills */}
      <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:20 }}>
        {PRESETS.map((p,i) => (
          <button key={i} onClick={() => selectPreset(i)} style={{
            padding:'8px 16px', borderRadius:999, border:'1px solid', cursor:'pointer',
            fontFamily:'inherit', fontSize:'.8125rem', fontWeight:500,
            transition:'all .2s',
            background: activePreset===i ? 'rgba(139,127,168,.25)' : 'rgba(26,31,46,.7)',
            borderColor: activePreset===i ? 'rgba(139,127,168,.6)' : 'rgba(255,255,255,.08)',
            color: activePreset===i ? '#D4CEEA' : '#8892A8',
          }}>
            {p.label}
          </button>
        ))}
      </div>

      {/* Prompt textarea */}
      <div style={{ position:'relative', marginBottom:16 }}>
        <textarea
          value={prompt}
          onChange={e => { setPrompt(e.target.value); setPreset(null); setResult(null); setPhase('idle'); }}
          placeholder="Describe your brand — industry, aesthetic, inspirations, target audience…"
          rows={4}
          disabled={phase==='loading'}
          style={{
            width:'100%', padding:'16px', borderRadius:14,
            background:'rgba(13,16,23,.7)', border:'1px solid rgba(46,51,71,.8)',
            color:'#B8C2D4', fontSize:'.9375rem', fontFamily:'DM Sans,sans-serif',
            lineHeight:1.65, resize:'vertical', outline:'none',
            transition:'border-color .2s',
          }}
          onFocus={e => e.target.style.borderColor='rgba(139,127,168,.5)'}
          onBlur={e => e.target.style.borderColor='rgba(46,51,71,.8)'}
        />
        <div style={{ position:'absolute', bottom:14, right:16, fontSize:'.6875rem', color:'#4A5068', fontFamily:'JetBrains Mono,monospace' }}>
          {prompt.length} chars
        </div>
      </div>

      {/* Generate button */}
      <div style={{ display:'flex', gap:12, alignItems:'center' }}>
        <button
          onClick={generate}
          disabled={!prompt.trim() || phase==='loading'}
          style={{
            display:'inline-flex', alignItems:'center', gap:10,
            padding:'14px 28px', borderRadius:14, border:'none', cursor:'pointer',
            fontFamily:'inherit', fontSize:'.9375rem', fontWeight:500,
            background: (!prompt.trim() || phase==='loading') ? 'rgba(46,51,71,.5)' : 'linear-gradient(135deg,#A8C8DC,#B4AACB 55%,#C8A8D4)',
            color: (!prompt.trim() || phase==='loading') ? '#4A5068' : '#07090E',
            boxShadow: (!prompt.trim() || phase==='loading') ? 'none' : '0 0 40px rgba(139,127,168,.22)',
            transition:'all .3s',
          }}
        >
          {phase==='loading' ? (
            <>
              <span style={{ display:'inline-block', width:14, height:14, border:'2px solid rgba(0,0,0,.3)', borderTopColor:'#07090E', borderRadius:'50%', animation:'spin .7s linear infinite' }}></span>
              Generating…
            </>
          ) : '⚡ Generate Identity'}
        </button>
        {phase==='done' && (
          <button onClick={reset} style={{ background:'none', border:'none', cursor:'pointer', color:'#8892A8', fontSize:'.875rem', fontFamily:'inherit', padding:'8px 12px', borderRadius:10, transition:'color .2s' }}
            onMouseOver={e=>(e.target as HTMLElement).style.color='#D8DFE8'}
            onMouseOut={e=>(e.target as HTMLElement).style.color='#8892A8'}>
            ↺ Start over
          </button>
        )}
      </div>

      {/* Loading stages */}
      {phase==='loading' && (
        <div style={{ marginTop:24, padding:'20px 24px', borderRadius:16, background:'rgba(19,23,32,.6)', border:'1px solid rgba(46,51,71,.6)' }}>
          {LOADING_STAGES.map((s,i) => (
            <div key={i} style={{ display:'flex', alignItems:'center', gap:12, padding:'8px 0', opacity: i<stage?0.4 : i===stage?1 : 0.2, transition:'opacity .4s' }}>
              <div style={{ width:6, height:6, borderRadius:'50%', background: i<stage?'#A8D4C8' : i===stage?'#B4AACB':'#2E3347', transition:'background .4s', flexShrink:0 }}></div>
              <span style={{ fontSize:'.875rem', color: i===stage?'#D8DFE8':'#8892A8', fontWeight: i===stage?500:400 }}>{s}</span>
              {i===stage && <span style={{ marginLeft:'auto', fontFamily:'JetBrains Mono,monospace', fontSize:'.625rem', color:'#4A5068' }}>running</span>}
              {i<stage && <span style={{ marginLeft:'auto', fontFamily:'JetBrains Mono,monospace', fontSize:'.625rem', color:'#A8D4C8' }}>done ✓</span>}
            </div>
          ))}
          <div style={{ marginTop:16, height:2, borderRadius:1, background:'rgba(46,51,71,.6)', overflow:'hidden' }}>
            <div style={{ height:'100%', background:'linear-gradient(90deg,#A8C8DC,#C8A8D4)', borderRadius:1, width:`${(stage/3)*100}%`, transition:'width .8s ease' }}></div>
          </div>
        </div>
      )}

      {/* Result */}
      {phase==='done' && result && (
        <div style={{ marginTop:24, animation:'fadeup .6s cubic-bezier(.16,1,.3,1) forwards' }}>

          {/* Header */}
          <div style={{ padding:'24px 28px', borderRadius:'16px 16px 0 0', background:'rgba(19,23,32,.8)', border:'1px solid rgba(46,51,71,.6)', borderBottom:'none' }}>
            <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
              <div>
                <div style={{ fontFamily:'JetBrains Mono,monospace', fontSize:'.6875rem', color:'#8892A8', letterSpacing:'.1em', textTransform:'uppercase', marginBottom:8 }}>{result.industry}</div>
                <div style={{ fontFamily:'Cormorant Garamond,serif', fontSize:'2.5rem', fontWeight:300, color:'#D8DFE8', letterSpacing:'-.03em', lineHeight:1 }}>{result.name}</div>
                <div style={{ fontSize:'.9375rem', color:'#8892A8', marginTop:6, fontStyle:'italic', fontFamily:'Cormorant Garamond,serif' }}>{result.tagline}</div>
              </div>
              <span style={{ padding:'6px 14px', borderRadius:999, fontSize:'.6875rem', fontFamily:'JetBrains Mono,monospace', color:'#A8D4C8', background:'rgba(168,212,200,.08)', border:'1px solid rgba(168,212,200,.2)' }}>
                Identity Generated ✓
              </span>
            </div>
          </div>

          {/* Palette */}
          <div style={{ padding:'20px 28px', background:'rgba(13,16,23,.5)', border:'1px solid rgba(46,51,71,.6)', borderTop:'none', borderBottom:'none' }}>
            <div style={{ fontFamily:'JetBrains Mono,monospace', fontSize:'.625rem', color:'#4A5068', letterSpacing:'.12em', textTransform:'uppercase', marginBottom:14 }}>Brand Palette</div>
            <div style={{ display:'flex', gap:10 }}>
              {result.palette.map((sw,i) => (
                <div key={i} style={{ flex:1, minWidth:0 }}>
                  <div style={{ height:56, borderRadius:12, background:sw.hex, boxShadow:'0 0 0 1px rgba(255,255,255,.08)', marginBottom:8, transition:'transform .2s', cursor:'default' }}
                    onMouseOver={e=>(e.currentTarget as HTMLElement).style.transform='translateY(-3px)scale(1.05)'}
                    onMouseOut={e=>(e.currentTarget as HTMLElement).style.transform=''}></div>
                  <div style={{ fontSize:'.5625rem', fontFamily:'JetBrains Mono,monospace', color:'#8892A8', textAlign:'center', lineHeight:1.3 }}>{sw.hex}</div>
                  <div style={{ fontSize:'.625rem', color:'#4A5068', textAlign:'center', marginTop:2 }}>{sw.name}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Type + Concept */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', border:'1px solid rgba(46,51,71,.6)', borderTop:'1px solid rgba(46,51,71,.3)', borderRadius:'0 0 16px 16px', overflow:'hidden' }}>
            <div style={{ padding:'20px 24px', background:'rgba(19,23,32,.6)', borderRight:'1px solid rgba(46,51,71,.4)' }}>
              <div style={{ fontFamily:'JetBrains Mono,monospace', fontSize:'.625rem', color:'#4A5068', letterSpacing:'.12em', textTransform:'uppercase', marginBottom:12 }}>Typography</div>
              <div style={{ fontFamily:'Cormorant Garamond,serif', fontSize:'1.75rem', fontWeight:300, color:'#D8DFE8', lineHeight:1.1, marginBottom:6 }}>Display</div>
              <div style={{ fontSize:'.8125rem', color:'#8892A8', marginBottom:12 }}>{result.display}</div>
              <div style={{ fontSize:'1rem', color:'#D8DFE8', marginBottom:4 }}>Interface</div>
              <div style={{ fontSize:'.8125rem', color:'#8892A8' }}>{result.ui}</div>
            </div>
            <div style={{ padding:'20px 24px', background:'rgba(13,16,23,.5)' }}>
              <div style={{ fontFamily:'JetBrains Mono,monospace', fontSize:'.625rem', color:'#4A5068', letterSpacing:'.12em', textTransform:'uppercase', marginBottom:12 }}>Logo Concept</div>
              <p style={{ fontSize:'.875rem', color:'#B8C2D4', lineHeight:1.7, fontWeight:300 }}>{result.concept}</p>
            </div>
          </div>

          {/* Regenerate CTA */}
          <div style={{ marginTop:16, display:'flex', gap:10, alignItems:'center' }}>
            <button onClick={generate} style={{
              padding:'10px 20px', borderRadius:12, border:'1px solid rgba(139,127,168,.3)', cursor:'pointer',
              fontFamily:'inherit', fontSize:'.875rem', color:'#B4AACB', background:'rgba(139,127,168,.08)',
              transition:'all .2s',
            }}
              onMouseOver={e=>{ (e.currentTarget as HTMLElement).style.borderColor='rgba(139,127,168,.6)'; (e.currentTarget as HTMLElement).style.background='rgba(139,127,168,.16)'; }}
              onMouseOut={e=>{ (e.currentTarget as HTMLElement).style.borderColor='rgba(139,127,168,.3)'; (e.currentTarget as HTMLElement).style.background='rgba(139,127,168,.08)'; }}>
              ↺ Regenerate variant
            </button>
            <span style={{ fontSize:'.75rem', color:'#4A5068' }}>Each generation produces a unique direction</span>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin { to { transform:rotate(360deg) } }
        @keyframes fadeup { from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)} }
      `}</style>
    </div>
  );
}
