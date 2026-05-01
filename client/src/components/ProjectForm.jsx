import { Plus, Trash2 } from 'lucide-react'
import React from 'react'

const ProjectForm = ({ data = [], onChange }) => {

  const safeData = Array.isArray(data) ? data : []

  const addProject = () => {
    const newProject = {
      name: "",
      type: "",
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

                <textarea
                  placeholder="Describe your project"
                  value={project.description || ""}
                  onChange={(e) => updateProject(index, "description", e.target.value)}
                  className="col-span-2 w-full px-3 py-2 text-sm rounded-lg border border-gray-300 resize-none"
                  rows={3}
                />

              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  )
}

export default ProjectForm