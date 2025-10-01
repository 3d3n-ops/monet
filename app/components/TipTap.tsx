'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { useState } from 'react'

interface TipTapEditorProps {
  initialContent?: string
  onSave?: (content: string) => void
  onBack?: () => void
}

const TipTapEditor = ({ initialContent = '', onSave, onBack }: TipTapEditorProps) => {
  const [isSaving, setIsSaving] = useState(false)
  const [title, setTitle] = useState('')

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
    ],
    content: initialContent,
    immediatelyRender: false, // Fix SSR hydration mismatch
    editorProps: {
      attributes: {
        class: 'prose prose-lg max-w-none focus:outline-none min-h-[400px] p-6',
        'data-placeholder': 'What will you write today?',
      },
    },
  })

  const handleSave = async () => {
    if (!editor || !onSave) return
    
    setIsSaving(true)
    try {
      const content = editor.getHTML()
      await onSave(content)
    } finally {
      setIsSaving(false)
    }
  }

  if (!editor) {
    return null
  }

  return (
    <div className="min-h-screen bg-[#E9D2A8] flex flex-col">
      {/* Back Button */}
      <div className="px-6 py-4">
        <button
          onClick={onBack}
          className="bg-[#D4B896] hover:bg-[#C4A886] text-black px-4 py-2 rounded-full font-medium transition-colors duration-200 flex items-center gap-2"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Back
        </button>
        
        {/* Saving Status */}
        {isSaving && (
          <div className="mt-2 text-sm text-black/70">
            Saving changes...
          </div>
        )}
      </div>

      {/* Centered Content Container */}
      <div className="flex-1 flex justify-center items-start px-6">
        <div className="w-full max-w-2xl">
          {/* Title Field */}
          <div className="mb-6">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title"
              className="w-full text-2xl font-bold text-black bg-transparent border-none outline-none placeholder-black/50"
            />
          </div>

          {/* Editor Container */}
          <div className="bg-transparent">
            <EditorContent editor={editor} />
          </div>
        </div>
      </div>

      {/* Bottom Menu Bar */}
      <div className="px-6 py-4 mt-auto flex justify-center">
        <div className="bg-[#FFEDCA] rounded-full px-6 py-3 shadow-sm border border-black/10">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {/* Text Formatting */}
            <div className="flex items-center gap-1 border-r border-black/20 pr-3 mr-3">
              <button
                onClick={() => editor.chain().focus().toggleBold().run()}
                className={`p-2 rounded hover:bg-black/5 transition-colors ${
                  editor.isActive('bold') ? 'bg-black/10' : ''
                }`}
                title="Bold"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M15.6 10.79c.97-.67 1.65-1.77 1.65-2.79 0-2.26-1.75-4-4-4H7v14h7.04c2.09 0 3.71-1.7 3.71-3.79 0-1.52-.86-2.82-2.15-3.42zM10 6.5h3c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-3v-3zm3.5 9H10v-3h3.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5z"/>
                </svg>
              </button>
              
              <button
                onClick={() => editor.chain().focus().toggleItalic().run()}
                className={`p-2 rounded hover:bg-black/5 transition-colors ${
                  editor.isActive('italic') ? 'bg-black/10' : ''
                }`}
                title="Italic"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M10 4v3h2.21l-3.42 8H6v3h8v-3h-2.21l3.42-8H18V4h-8z"/>
                </svg>
              </button>

              <button
                onClick={() => editor.chain().focus().toggleStrike().run()}
                className={`p-2 rounded hover:bg-black/5 transition-colors ${
                  editor.isActive('strike') ? 'bg-black/10' : ''
                }`}
                title="Strikethrough"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M10 19h4v-3h-4v3zM5 4v3h5v3h4V7h5V4H5zM3 14h18v-2H3v2z"/>
                </svg>
              </button>
            </div>

            {/* Headings */}
            <div className="flex items-center gap-1 border-r border-black/20 pr-3 mr-3">
              <button
                onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                className={`p-2 rounded hover:bg-black/5 transition-colors ${
                  editor.isActive('heading', { level: 1 }) ? 'bg-black/10' : ''
                }`}
                title="Heading 1"
              >
                H1
              </button>
              <button
                onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                className={`p-2 rounded hover:bg-black/5 transition-colors ${
                  editor.isActive('heading', { level: 2 }) ? 'bg-black/10' : ''
                }`}
                title="Heading 2"
              >
                H2
              </button>
              <button
                onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                className={`p-2 rounded hover:bg-black/5 transition-colors ${
                  editor.isActive('heading', { level: 3 }) ? 'bg-black/10' : ''
                }`}
                title="Heading 3"
              >
                H3
              </button>
            </div>

            {/* Lists */}
            <div className="flex items-center gap-1 border-r border-black/20 pr-3 mr-3">
              <button
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                className={`p-2 rounded hover:bg-black/5 transition-colors ${
                  editor.isActive('bulletList') ? 'bg-black/10' : ''
                }`}
                title="Bullet List"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4 6h2v2H4V6zm0 5h2v2H4v-2zm0 5h2v2H4v-2zm16-8V6H8v2h12zm0 5v-2H8v2h12zm0 5v-2H8v2h12z"/>
                </svg>
              </button>
              <button
                onClick={() => editor.chain().focus().toggleOrderedList().run()}
                className={`p-2 rounded hover:bg-black/5 transition-colors ${
                  editor.isActive('orderedList') ? 'bg-black/10' : ''
                }`}
                title="Numbered List"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M2 17h2v.5H3v1h1v.5H2v1h3v-4H2v1zm1-9h1V4H2v1h1v3zm-1 3h1.5L3 13.5 4.5 12H6l-2.5 2.5L6 17H4.5L3 15.5 1.5 17H0l2.5-2.5L0 12h1.5L3 13.5 1.5 12H2zm3-3v2h11v-2H5zm0 7h11v-2H5v2zm0-4h11V9H5v2z"/>
                </svg>
              </button>
            </div>

            {/* Blockquote */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => editor.chain().focus().toggleBlockquote().run()}
                className={`p-2 rounded hover:bg-black/5 transition-colors ${
                  editor.isActive('blockquote') ? 'bg-black/10' : ''
                }`}
                title="Blockquote"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 17h3l2-4V7H5v6h3l-2 4zm8 0h3l2-4V7h-6v6h3l-2 4z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TipTapEditor