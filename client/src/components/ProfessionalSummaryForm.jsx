import React, { useState } from 'react'
import { Loader2, Sparkles } from 'lucide-react'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import api from '../configs/api'

const ProfessionalSummaryForm = ({ data, onChange,setResumeData }) => {

const { token } =useSelector(state => state.auth)
const [isGenerating, setIsGenerating] = useState(false)

const generateSummary = async (params) => {
  try {
    setIsGenerating(true)
    const prompt = `enhance my professional summary "${data}"`
    const response = await api.post('/api/ai/enhance-pro-sum',{userContent:prompt},{headers:{Authorization: `Bearer ${token}`}})
    setResumeData(prev => ({...prev,professional_summary: response.data.enhancedContent}))
    
  } catch (error) {
    toast.error(error?.response?.data?.message || error.message)
  }
  finally{
    setIsGenerating(false)
  }
}

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5">

      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            Professional Summary
          </h2>
          <p className="text-sm text-gray-500">
            Add summary for your resume here
          </p>
        </div>

        {/* AI Button */}
        <button
  disabled={isGenerating}
  onClick={generateSummary}
  className="flex items-center gap-1 px-3 py-1.5 text-sm rounded-lg bg-purple-100 text-purple-600 hover:bg-purple-200"
>
  {isGenerating ? (
    <Loader2 className="size-4 animate-spin" />
  ) : (
    <>
  <Sparkles size={14} />
  <span>{isGenerating ? "Enhancing..." : "AI Enhance"}</span>
</>
  )}

          
          
        </button>
      </div>

      {/* Textarea */}
      <textarea
        value={data}
        onChange={(e) => onChange(e.target.value)}
        rows={5}
        placeholder="Write a compelling professional summary that highlights your key strengths and career objectives..."
        className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
      />

      {/* Tip */}
      <p className="text-xs text-gray-500 mt-2 text-center">
        Tip: Keep it concise (3–4 sentences) and focus on your most relevant achievements and skills.
      </p>

    </div>
  )
}

export default ProfessionalSummaryForm