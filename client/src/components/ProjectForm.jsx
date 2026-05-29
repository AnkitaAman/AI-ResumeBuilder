import { Plus, Trash2, Sparkles, Loader2 } from 'lucide-react'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import api from '../configs/api'

const ProjectForm = ({ data = [], onChange }) => {

  const { token } = useSelector(state => state.auth)
  const [generatingIndex, setGeneratingIndex] = useState(-1)

  const safeData = Array.isArray(data) ? data : []

  const addProject = () => {
    const newProject = {
      name: "",
      type: "",
      link: "",
      description: "",
    }
    onChange([...safeData, newProject])
  }

  const removeProject = (index) => {
    const updated = safeData.filter((_, i) => i !== index)
    onChange(updated)
  }

  const updateProject = (index, field, value) => {
    const updated = [...safeData]
    updated[index] = { ...updated[index], [field]: value }
    onChange(updated)
  }

  const generateDescription = async (index) => {
    setGeneratingIndex(index)
    const project = data[index]
    const prompt = `enhance this project description ${project.description} for the project ${project.name} of type ${project.type}.`
    try {
      const {data} = await api.post('/api/ai/enhance-pro-desc',{userContent:prompt},{headers: { Authorization: `Bearer ${token}`}})
      updateProject(index,"description",data.enhancedContent)
    } catch (error) {
      toast.error(error.message)
      
    }finally{
      setGeneratingIndex(-1)
    }
  }

  return (
    <div>

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-lg font-semibold">Projects</h2>
          <p className="text-sm text-gray-500">
            Add your project details
          </p>
        </div>

        <button
          onClick={addProject}
          className="flex items-center gap-1 px-3 py-1.5 text-sm rounded-lg 
          bg-green-100 text-green-700 hover:bg-green-200"
        >
          <Plus className="w-4 h-4" />
          Add Project
        </button>
      </div>

      {/* Project List */}
      {safeData.length === 0 ? (
        <p className="text-sm text-gray-400">No projects added yet</p>
      ) : (
        <div className="space-y-4">
          {safeData.map((project, index) => (

            <div key={index} className="p-4 border border-gray-200 rounded-lg space-y-3">

              {/* Top Row */}
              <div className="flex justify-between items-center">
                <h4 className="font-medium">Project #{index + 1}</h4>
                <button onClick={() => removeProject(index)}>
                  <Trash2 className="w-4 h-4 text-red-500" />
                </button>
              </div>

              {/* Inputs */}
              <div className="grid gap-3">

                <input
                  type="text"
                  placeholder="Project Name"
                  value={project.name || ""}
                  onChange={(e) => updateProject(index, "name", e.target.value)}
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300"
                />

                <input
                  type="text"
                  placeholder="Project Type"
                  value={project.type || ""}
                  onChange={(e) => updateProject(index, "type", e.target.value)}
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300"
                />

                <input
                  type="url"
                  placeholder="Project Link"
                  value={project.link || ""}
                  onChange={(e) => updateProject(index, "link", e.target.value)}
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300"
                />

                <div className="space-y-2">
                  <div className='flex items-center justify-between'>
                    <label className="text-sm font-medium">
                      Project Description
                    </label>

                    <button
                      onClick={() => generateDescription(index)}
                      disabled={generatingIndex === index || !project.name || !project.type}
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
                    placeholder="Describe your project"
                    value={project.description || ""}
                    onChange={(e) => updateProject(index, "description", e.target.value)}
                    className="col-span-2 w-full px-3 py-2 text-sm rounded-lg border border-gray-300 resize-none"
                    rows={3}
                  />
                </div>

              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  )
}

export default ProjectForm
