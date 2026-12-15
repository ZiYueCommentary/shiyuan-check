import { useEffect, useState } from 'react';
import { BookPlus, Check, Copy, Github, X } from 'lucide-react';
import skillContent from '../../SKILL.md?raw';

const GITHUB_REPO_URL = 'https://github.com/ZiYueCommentary/shiyuan-check';

export function FloatingActions() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(skillContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // 剪贴板权限受限时静默忽略
    }
  };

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
          href={GITHUB_REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          title="GitHub 仓库（占位链接）"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#1f1d1a] bg-[#1f1d1a] px-3.5 py-2 text-xs font-medium text-[#fffdf9] shadow-[0_4px_14px_rgba(31,29,26,0.14)] transition hover:-translate-y-0.5 hover:bg-[#35312c]"
        >
          <Github className="h-3.5 w-3.5" />
          <span>GitHub</span>
        </a>
      </div>

      {/* “如何拓展”弹窗（完整展示 SKILL.md） */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f1d1a]/35 px-4 py-6 backdrop-blur-[2px]"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="expand-guide-title"
            className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-2xl border border-[#e6dfd3] bg-[#fffdf9] p-5 sm:p-6 shadow-[0_16px_40px_rgba(31,29,26,0.16)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#efe9df] pb-3.5">
              <div>
                <h2
                  id="expand-guide-title"
                  className="font-serif-sc text-lg font-bold text-[#1f1d1a]"
                >
                  如何拓展文献资料库（SKILL.md）
                </h2>
                <p className="mt-1 text-xs text-[#766f65]">
                  可直接复制下方完整 SKILL 规范给任意 AI 助手，或按规范手动增补资料库
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#dcd3c4] bg-[#faf7f1] px-2.5 py-1.5 text-xs font-medium text-[#1f1d1a] transition hover:border-[#9a5b13] hover:text-[#9a5b13] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#235d47]" />
                      <span className="text-[#235d47]">已复制</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>复制 SKILL</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="关闭弹窗"
                  className="rounded-lg p-1.5 text-[#766f65] transition hover:bg-[#f3efe7] hover:text-[#1f1d1a] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-4 flex-1 overflow-y-auto rounded-xl border border-[#ede6da] bg-[#faf7f1] p-4">
              <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-[#2c2924]">
                {skillContent}
              </pre>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
