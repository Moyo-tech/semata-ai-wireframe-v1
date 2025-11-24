"use client"
import { X, Sparkles, Send, Maximize2 } from "lucide-react"

interface AiChatbotProps {
  title: string
  suggestedPrompts: string[]
  isOpen: boolean
  onClose: () => void
  onExpand: () => void
}

export function AiChatbot({ title, suggestedPrompts, isOpen, onClose, onExpand }: AiChatbotProps) {
  if (!isOpen) return null

  return (
    <div className="fixed bottom-8 right-8 w-full max-w-sm bg-white shadow-2xl rounded-xl z-70 flex flex-col animate-in slide-in-from-bottom-8 duration-300">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-neutral-200">
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-primary" />
          <h3 className="text-base font-semibold text-neutral-900">{title}</h3>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onExpand}
            className="p-2 rounded-lg hover:bg-neutral-100 text-neutral-500 hover:text-neutral-900 transition-colors"
            aria-label="Expand"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-neutral-100 text-neutral-500 hover:text-neutral-900 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[40vh]">
        {/* Suggested Prompts */}
        <div>
          <p className="text-xs font-medium text-neutral-600 mb-2">Suggested prompts</p>
          <div className="flex flex-wrap gap-2">
            {suggestedPrompts.slice(0, 4).map((prompt, i) => (
              <button
                key={i}
                className="text-left text-xs text-neutral-700 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 rounded-md px-2 py-1.5 transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Input */}
      <div className="p-4 border-t border-neutral-200 bg-white rounded-b-xl">
        <div className="relative">
          <input
            type="text"
            placeholder="Ask a question..."
            className="w-full pl-4 pr-12 py-2 text-sm bg-neutral-100 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-colors"
          />
          <button className="absolute inset-y-0 right-0 flex items-center justify-center w-10 text-neutral-500 hover:text-primary transition-colors">
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}