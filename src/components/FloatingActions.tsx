import { useState } from 'react';
import { BookPlus, Github, X } from 'lucide-react';

const GITHUB_PLACEHOLDER_URL = 'https://github.com/your-username/shiyuan-check';

export function FloatingActions() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* 右下角双悬浮按钮 */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#d9d0c1] bg-[#fffdf9]/95 px-3.5 py-2 text-xs font-medium text-[#1f1d1a] shadow-[0_4px_14px_rgba(31,29,26,0.08)] backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-[#9a5b13] hover:text-[#9a5b13] cursor-pointer"
        >
          <BookPlus className="h-3.5 w-3.5" />
          <span>如何拓展</span>
        </button>

        <a
          href={GITHUB_PLACEHOLDER_URL}
          target="_blank"
          rel="noopener noreferrer"
          title="GitHub 仓库（占位链接）"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#1f1d1a] bg-[#1f1d1a] px-3.5 py-2 text-xs font-medium text-[#fffdf9] shadow-[0_4px_14px_rgba(31,29,26,0.14)] transition hover:-translate-y-0.5 hover:bg-[#35312c]"
        >
          <Github className="h-3.5 w-3.5" />
          <span>GitHub</span>
        </a>
      </div>

      {/* “如何拓展”弹窗 */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f1d1a]/35 px-4 backdrop-blur-[2px]"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="expand-guide-title"
            className="w-full max-w-lg rounded-2xl border border-[#e6dfd3] bg-[#fffdf9] p-6 shadow-[0_16px_40px_rgba(31,29,26,0.16)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="expand-guide-title"
                  className="font-serif-sc text-lg font-bold text-[#1f1d1a]"
                >
                  如何拓展文献资料库
                </h2>
                <p className="mt-1 text-xs text-[#766f65]">
                  支持人工增补或让 AI 助手依据仓库内的 SKILL.md 自动拓展
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="关闭弹窗"
                className="rounded-lg p-1.5 text-[#766f65] transition hover:bg-[#f3efe7] hover:text-[#1f1d1a] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs sm:text-[13px] leading-relaxed text-[#3f3b35]">
              <div className="rounded-xl border border-[#ede6da] bg-[#faf7f1] p-3.5">
                <div className="font-medium text-[#1f1d1a]">1. 让 AI 自动拓展（推荐）</div>
                <p className="mt-1 text-[#5c564e]">
                  仓库根目录已提供 <code className="rounded bg-[#efe9df] px-1.5 py-0.5 text-[#1f1d1a]">SKILL.md</code>，直接向 AI 说明你想补充的典籍，AI 会按规范自动补全字段并维护双向交叉引用。
                </p>
              </div>

              <div className="rounded-xl border border-[#ede6da] bg-[#faf7f1] p-3.5">
                <div className="font-medium text-[#1f1d1a]">2. 手动编辑与硬性校验</div>
                <p className="mt-1 text-[#5c564e]">
                  编辑 <code className="rounded bg-[#efe9df] px-1.5 py-0.5 text-[#1f1d1a]">src/data/sources.json</code> 添加条目。若填写了库内 <code className="rounded bg-[#efe9df] px-1.5 py-0.5 text-[#1f1d1a]">sourceId</code>，双方必须互为交叉引用；无引用时填 <code className="rounded bg-[#efe9df] px-1.5 py-0.5 text-[#1f1d1a]">[]</code>。
                </p>
                <p className="mt-2 text-[#5c564e]">
                  修改完成后运行 <code className="rounded bg-[#efe9df] px-1.5 py-0.5 text-[#1f1d1a]">npm run validate</code> 或 <code className="rounded bg-[#efe9df] px-1.5 py-0.5 text-[#1f1d1a]">npm run build</code> 进行结构校验。
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
