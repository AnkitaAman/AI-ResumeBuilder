import { Briefcase, Plus, Trash2, Sparkles, Loader2 } from 'lucide-react'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import api from '../configs/api'

const ExperienceForm = ({ data = [], onChange }) => {

  const { token } = useSelector(state => state.auth)

  const [generatingIndex, setGeneratingIndex] = useState(-1)

  const safeData = Array.isArray(data) ? data : []
  


  const addExperience = () => {
    const newExperience = {
      company: "",
      position: "",
      start_date: "",
      end_date: "",
      description: "",
      is_current: false,
    }
    onChange([...safeData, newExperience])
  }

  const removeExperience = (index) => {
    const updated = safeData.filter((_, i) => i !== index)
    onChange(updated)
  }

  const updateExperience = (index, field, value) => {
    const updated = [...safeData]
    updated[index] = { ...updated[index], [field]: value }
    onChange(updated)
  }

  const generateDescription = async (index) => {
    setGeneratingIndex(index)
    const experience = data[index]
    const prompt = `enhance this job description ${experience.description} for the position of ${experience.position} at ${experience.company}.`
    try {
      const {data} = await api.post('/api/ai/enhance-pro-desc',{userContent:prompt},{headers: { Authorization: `Bearer ${token}`}})
      updateExperience(index,"description",data.enhancedContent)
    } catch (error) {
      toast.error(error.message)
      
    }finally{
      setGeneratingIndex(-1)
    }
  }

  return (
    <div className='space-y-6'>

      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            Professional Experience
          </h2>
          <p className="text-sm text-gray-500">
            Add your job Experience
          </p>
        </div>

        <button
          onClick={addExperience}
          className="flex items-center gap-1 px-3 py-1.5 text-sm rounded-lg bg-green-100 text-green-600 hover:bg-green-200 transition-colors"
        >
          <Plus size={14} />
          Add Experience
        </button>
      </div>

      {/* Empty State */}
      {safeData.length === 0 ? (
        <div className='text-center py-8 text-gray-500'>
          <Briefcase className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No experience added yet.</p>
          <p className="text-sm text-gray-500">
            Click "Add Experience" to get started.
          </p>
        </div>
      ) : (

        <div className='space-y-4'>
          {safeData.map((experience, index) => (

            <div key={index} className="p-4 border border-gray-200 rounded-lg space-y-3">

              {/* Top Row */}
              <div className='flex justify-between items-start'>
                <h4 className="font-medium">Experience #{index + 1}</h4>
                <button onClick={() => removeExperience(index)}>
                  <Trash2 className="size-4 text-red-500" />
                </button>
              </div>

              {/* Inputs */}
              <div className='grid md:grid-cols-2 gap-3'>

                <input
                  type="text"
                  value={experience.company || ""}
                  onChange={(e) => updateExperience(index, "company", e.target.value)}
                  placeholder="Company"
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300"
                />

                <input
                  type="text"
                  value={experience.position || ""}
                  onChange={(e) => updateExperience(index, "position", e.target.value)}
                  placeholder="Job Title"
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300"
                />

                <input
                  type="month"
                  value={experience.start_date || ""}
                  onChange={(e) => updateExperience(index, "start_date", e.target.value)}
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300"
                />

                <input
                  type="month"
                  value={experience.end_date || ""}
                  onChange={(e) => updateExperience(index, "end_date", e.target.value)}
                  disabled={experience.is_current}
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300 disabled:bg-gray-100"
                />

              </div>

              {/* Checkbox */}
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={experience.is_current || false}
                  onChange={(e) =>
                    updateExperience(index, "is_current", e.target.checked)
                  }
                  className='rounded border-gray-300 text-blue-600 focus:ring-blue-500'
                />
                <span className='text-sm text-gray-700'>
                  Currently working here
                </span>
              </label>

              {/* Description + AI */}
              <div className="space-y-2">

                <div className='flex items-center justify-between'>
                  <label className="text-sm font-medium">
                    Job Description
                  </label>

                  <button
                     onClick={() => generateDescription(index)}
                     disabled={generatingIndex === index || !experience.position || !experience.company}
                   className='flex items-center gap-1 px-2 py-1 text-xs bg-purple-100 
                        text-purple-700 rounded hover:bg-purple-200 transition-colors disabled:opacity-50'
>
                       {generatingIndex === index ? (
                         <Loader2 className="w-3 h-3 animate-spin"/>
                           ) : (
                           <Sparkles className="w-3 h-3" />
                                   )}

                           Enhance with AI
                              </button>
                </div>

                <textarea
                  value={experience.description || ""}
                  onChange={(e) =>
                    updateExperience(index, "description", e.target.value) 
                  }
                  rows={4}
                  className="w-full text-sm px-3 py-2 rounded-lg resize-none border border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Describe your responsibilities and achievements..."
                />

              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  )
}

export default ExperienceForm