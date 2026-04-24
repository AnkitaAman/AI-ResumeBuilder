import React from 'react'
import { Sparkles } from 'lucide-react'

const ProfessionalSummaryForm = ({ data, onChange }) => {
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
        <button className="flex items-center gap-1 px-3 py-1.5 text-sm rounded-lg bg-purple-100 text-purple-600 hover:bg-purple-200">
          <Sparkles size={14} />
          AI Enhance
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