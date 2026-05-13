import { GraduationCap, Plus, Trash2 } from 'lucide-react'
import React from 'react'

const EducationForm = ({ data = [], onChange }) => {

  const safeData = Array.isArray(data) ? data : []

  const addEducation = () => {
    const newEdu = {
      institution: "",
      degree: "",
      field: "",
      start_date: "",
      graduation_date: "",
      gpa: "",
      is_current: false,
    }
    onChange([...safeData, newEdu])
  }

  const removeEducation = (index) => {
    const updated = safeData.filter((_, i) => i !== index)
    onChange(updated)
  }

  const updateEducation = (index, field, value) => {
    const updated = [...safeData]
    updated[index] = { ...updated[index], [field]: value }
    onChange(updated)
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold">Education</h2>
          <p className="text-sm text-gray-500">
            Add your educational details
          </p>
        </div>

        <button
          onClick={addEducation}
          className="flex items-center gap-1 px-3 py-1.5 text-sm rounded-lg 
          bg-green-100 text-green-700 hover:bg-green-200"
        >
          <Plus className="w-4 h-4" />
          Add Education
        </button>
      </div>

      {/* Empty State */}
      {safeData.length === 0 ? (
        <div className="text-center py-10 text-gray-400">
          <GraduationCap className="w-12 h-12 mx-auto mb-2" />
          <p>No education added yet</p>
        </div>
      ) : (

        <div className="space-y-4">
          {safeData.map((edu, index) => (

            <div key={index} className="p-4 border border-gray-200 rounded-lg space-y-3">

              {/* Top Row */}
              <div className="flex justify-between items-center">
                <h4 className="font-medium">Education #{index + 1}</h4>
                <button onClick={() => removeEducation(index)}>
                  <Trash2 className="w-4 h-4 text-red-500" />
                </button>
              </div>

              {/* Inputs */}
              <div className="grid md:grid-cols-2 gap-3">

                <input
                  type="text"
                  placeholder="Institution Name"
                  value={edu.institution || ""}
                  onChange={(e) => updateEducation(index, "institution", e.target.value)}
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300"
                />

                <input
                  type="text"
                  placeholder="Degree (e.g., B.Tech)"
                  value={edu.degree || ""}
                  onChange={(e) => updateEducation(index, "degree", e.target.value)}
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300"
                />

                <input
                  type="text"
                  placeholder="Field of Study"
                  value={edu.field || ""}
                  onChange={(e) => updateEducation(index, "field", e.target.value)}
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300"
                />

                <input
                  type="month"
                  value={edu.graduation_date || ""}
                  onChange={(e) => updateEducation(index, "graduation_date", e.target.value)}
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300"
                />

               <input
                 type="text"
                placeholder="GPA"
                 required
                   value={edu.gpa || ""}
                   onChange={(e) => updateEducation(index, "gpa", e.target.value)}
                   className="px-3 py-2 text-sm rounded-lg border border-gray-300"
                        />

              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default EducationForm