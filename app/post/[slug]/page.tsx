'use client'

import { useRouter } from 'next/navigation'
import { useState, useEffect, use } from 'react'
import TipTapEditor from '../../components/TipTap'

interface PostPageProps {
  params: Promise<{
    slug: string
  }>
}

export default function PostPage({ params }: PostPageProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [initialContent, setInitialContent] = useState('')
  
  // Unwrap the params Promise using React.use()
  const resolvedParams = use(params)

  useEffect(() => {
    setIsLoading(false)
  }, [resolvedParams.slug])

  const handleSave = async (content: string) => {
    try {
      // In a real app, you'd save to a database or API
      console.log('Saving content:', content)
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Navigate back to home page
      router.push('/')
    } catch (error) {
      console.error('Error saving:', error)
    }
  }

  const handleBack = () => {
    router.push('/')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#E9D2A8] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-black/70">Loading editor...</p>
        </div>
      </div>
    )
  }

  return (
    <TipTapEditor
      initialContent={initialContent}
      onSave={handleSave}
      onBack={handleBack}
    />
  )
}
