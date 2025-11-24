"use client"
import { X, Sparkles, Send } from "lucide-react"

interface AiAssistantPanelProps {
  title: string
  suggestedPrompts: string[]
  isOpen: boolean
  onClose: () => void
}

export function AiAssistantPanel({ title, suggestedPrompts, isOpen, onClose }: AiAssistantPanelProps) {
  if (!isOpen) return null

  return (
    <>
      <div
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-60 animate-in fade-in duration-200"
        onClick={onClose}
      />
      <div className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-70 flex flex-col animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-200">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold text-neutral-900">{title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-neutral-100 text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Suggested Prompts */}
          <div>
            <p className="text-sm font-medium text-neutral-600 mb-3">Suggested prompts</p>
            <div className="grid grid-cols-1 gap-2">
              {suggestedPrompts.map((prompt, i) => (
                <button
                  key={i}
                  className="text-left text-sm text-neutral-700 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 rounded-lg px-4 py-2.5 transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Input */}
        <div className="p-4 border-t border-neutral-200 bg-white">
          <div className="relative">
            <input
              type="text"
              placeholder="Ask a question..."
              className="w-full pl-4 pr-12 py-2.5 text-sm bg-neutral-100 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-colors"
            />
            <button className="absolute inset-y-0 right-0 flex items-center justify-center w-10 text-neutral-500 hover:text-primary transition-colors">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  )
}