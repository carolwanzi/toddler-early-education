// ============================================================
// ParentGuide 家长引导卡片组件
// 设计风格: 日式水彩清新风 — 珊瑚橙左边框，米白渐变背景
// ============================================================
import { useState } from 'react';
import { ChevronDown, ChevronUp, BookOpen } from 'lucide-react';

interface ParentGuideProps {
  title?: string;
  steps: string[];
  tip?: string;
  collapsed?: boolean;
}

export function ParentGuide({ title = '家长引导', steps, tip, collapsed = false }: ParentGuideProps) {
  const [isOpen, setIsOpen] = useState(!collapsed);

  return (
    <div className="parent-guide p-4 mb-4 shadow-sm">
      <button
        className="w-full flex items-center justify-between gap-2 text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-orange-500 shrink-0" />
          <span className="font-bold text-orange-700 font-body text-sm">{title}</span>
        </div>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-orange-400 shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-orange-400 shrink-0" />
        )}
      </button>

      {isOpen && (
        <div className="mt-3 space-y-2">
          {steps.map((step, i) => (
            <div key={i} className="flex gap-2 items-start">
              <span className="shrink-0 w-5 h-5 rounded-full bg-orange-100 text-orange-600 text-xs font-bold flex items-center justify-center font-number mt-0.5">
                {i + 1}
              </span>
              <p className="text-sm text-amber-900 font-body leading-relaxed">{step}</p>
            </div>
          ))}
          {tip && (
            <div className="mt-3 p-3 bg-amber-50 rounded-xl border border-amber-200">
              <p className="text-xs text-amber-700 font-body">
                <span className="font-bold">💡 小贴士：</span>{tip}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
