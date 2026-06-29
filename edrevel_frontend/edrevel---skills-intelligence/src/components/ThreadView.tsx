import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, Sparkles, Search, Sliders } from 'lucide-react';
import { Message, FilterState } from '../types';
import { SUGGESTED_PROMPTS } from '../data';

interface ThreadViewProps {
  started: boolean;
  messages: Message[];
  filters: FilterState;
  onAskSuggestion: (index: number) => void;
  onCustomSubmit: (text: string) => void;
  onOpenFilters: () => void;
  onOpenSources: () => void;
}

export default function ThreadView({
  started,
  messages,
  filters,
  onAskSuggestion,
  onCustomSubmit,
  onOpenFilters,
  onOpenSources
}: ThreadViewProps) {
  const [inputValue, setInputValue] = useState('');
  const threadEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (threadEndRef.current) {
      threadEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    onCustomSubmit(inputValue.trim());
    setInputValue('');
  };

  const ini = (name: string) => {
    return name
      .split(' ')
      .map(x => x[0])
      .slice(0, 2)
      .join('');
  };

  const pcol = (val: number) => {
    if (val < 50) return 'var(--red)';
    if (val < 75) return 'var(--amber)';
    return 'var(--green)';
  };

  const barfill = (val: number) => {
    if (val >= 80) return 'var(--green)';
    if (val >= 65) return '#6FAE54';
    if (val >= 50) return 'var(--amber)';
    return 'var(--red)';
  };

  const AV_COLORS = ['#0E7BA0', '#5E8E3E', '#7B61C4', '#D9952B', '#2FA169', '#D24B38'];

  if (!started) {
    return (
      <div className="thread flex-1 overflow-y-auto px-5 select-none" id="landing-view-container">
        <div className="landing max-w-[620px] mx-auto w-full text-center py-12">
          <div className="eye tracking-[0.16em] uppercase font-bold text-teal flex items-center justify-center gap-1.5 mb-3.5">
            <Sparkles className="w-3.5 h-3.5" /> Skills Intelligence Engine
          </div>
          <h1 className="text-3xl font-bold font-display text-[#0E2440] mb-2">
            What do you want to know<br />about your workforce?
          </h1>
          <p className="text-muted text-sm max-w-[500px] mx-auto mb-7">
            Ask in plain language. Edrevel answers from skills matrices, assessments, compliance logs, and training programs—and queries for clarification when needed.
          </p>

          <form onSubmit={handleSubmit} className="askbar mb-8 focus-within:ring-4 focus-within:ring-teal-bg">
            <span className="spk">
              <Sparkles className="w-4 h-4 text-purple" />
            </span>
            <input
              id="landInput"
              type="text"
              placeholder="e.g. who's ready for the night shift on Line 3?"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="flex-1 text-sm text-ink outline-none border-none py-1.5"
            />
            <button type="submit" className="send hover:bg-teal-l active:scale-95 transition-all">
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="chiprow">
            {SUGGESTED_PROMPTS.map((prompt, i) => (
              <button
                key={i}
                className="qchip hover:-translate-y-[1px] cursor-pointer"
                onClick={() => onAskSuggestion(i)}
              >
                <span className="ic text-sm font-semibold" style={{ backgroundColor: `${prompt.color}1a` }}>
                  {prompt.icon}
                </span>
                <span className="text-[13px] font-medium text-ink2">{prompt.title}</span>
                <ArrowRight className="ar w-3.5 h-3.5 text-muted2 opacity-70 group-hover:opacity-100" />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="thread flex-1 overflow-y-auto px-5 py-4 space-y-4" id="active-chat-thread">
      {messages.map((msg) => {
        if (msg.sender === 'user') {
          return (
            <div key={msg.id} className="msg user flex flex-col items-end">
              <div className="bubble shadow-sm text-sm">{msg.text}</div>
            </div>
          );
        }

        return (
          <div key={msg.id} className="msg system flex flex-col items-start w-full">
             <div className="answer w-full">
               {msg.clar &&<div className="clarify">
                <span className="sp">↳</span>
              <div className="text-xs text-gray-500">
                  {msg.clar || `Filtered to active workspace scope · ${filters.period}.`}{' '}
                  <span className="chg font-bold hover:underline" onClick={onOpenFilters}>
                    change
                  </span>
                </div>
              </div>}
              <p className="text-sm text-gray-800 leading-relaxed mb-4">{msg.intro}</p>

              {msg.kpis && msg.kpis.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4">
                  {msg.kpis.map((kpi, kIdx) => (
                    <div key={`${kpi.title}-${kIdx}`} className="border border-gray-100 bg-[#F8FAFC] rounded-lg px-3 py-2.5">
                      <div className="text-[10px] uppercase font-bold text-gray-500 tracking-wide truncate">
                        {kpi.title}
                      </div>
                      <div className="mt-1 flex items-baseline gap-1.5">
                        <span className="text-lg font-semibold text-gray-900">{kpi.value}</span>
                        {kpi.unit && <span className="text-[11px] text-gray-500">{kpi.unit}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {msg.charts && msg.charts.length > 0 && (
                <div className="chart-stack">
                  {msg.charts.map((chart, cIdx) => {
                    const maxValue = Math.max(...chart.bars.map(bar => bar.value), 100);

                    return (
                      <div key={`${chart.title ?? chart.type}-${cIdx}`} className="chart-card">
                        <div className="chart-head">
                          <div>
                            <b>{chart.title ?? 'Chart'}</b>
                            {chart.yAxis && <span>{chart.yAxis}</span>}
                          </div>
                        </div>
                        <div className="chart-bars">
                          {chart.bars.map((bar, bIdx) => (
                            <div key={`${bar.name}-${bIdx}`} className="chart-row">
                              <span className="chart-label">{bar.name}</span>
                              <div className="chart-track">
                                <i style={{ width: `${Math.min((bar.value / maxValue) * 100, 100)}%`, backgroundColor: barfill(bar.value) }}></i>
                              </div>
                              <span className="chart-value">{bar.value}</span>
                            </div>
                          ))}
                        </div>
                        {chart.xAxis && <div className="chart-axis">{chart.xAxis}</div>}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* People profiles layout */}
              {msg.ppl && (
                <div className="ppl mb-4">
                  {msg.ppl.map((person, pIdx) => (
                    <div key={pIdx} className="prow hover:bg-slate-50/50 transition-colors">
                      <div
                        className="av"
                        style={{ backgroundColor: AV_COLORS[pIdx % AV_COLORS.length] }}
                      >
                        {ini(person.name)}
                      </div>
                      <div>
                        <b>{person.name}</b>
                        <span>{person.role}</span>
                      </div>
                      <div className="st font-bold" style={{ color: pcol(person.value) }}>
                        {person.value}%
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Interaction button feet */}
              {/* <div className="foot-act mt-4">
                <button
                  className="fbtn hover:bg-slate-100"
                  onClick={onOpenSources}
                >
                  ⌕ Sources
                </button>
                {msg.foot &&
                  msg.foot.map((act, aIdx) => (
                    <button
                      key={aIdx}
                      className="fbtn hover:bg-slate-100"
                      onClick={() => alert(`Executed program flow: "${act}"`)}
                    >
                      {act}
                    </button>
                  ))}
              </div> */}
            </div>
          </div>
        );
      })}
      <div ref={threadEndRef} />
    </div>
  );
}
