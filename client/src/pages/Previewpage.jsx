import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { dummyResumeData } from '../assets/assets'
import ResumePreview from '../components/ResumePreview'
import { ArrowLeftIcon } from 'lucide-react'
import api from '../configs/api'

const Previewpage = () => {
  const { resumeId } = useParams()
  const [isloading, setIsLoading] = React.useState(true)  
  const [resumeData, setResumeData] = React.useState(null)
  const loadResumeData = async () => {
    try {
      const { data } = await api.get(`/api/resumes/public/${resumeId}`)
      setResumeData(data.resume)
    } catch (error) {
      console.log(error.message);
    }finally{
      setIsLoading(false)
    
      
    }
  }

  useEffect(() => {
    loadResumeData()
  }, [])
  return resumeData ? (
    
    <div className='min-h-screen bg-slate-200 py-10'>
      <div className='w-[850px] mx-auto bg-white shadow-lg'>
        <ResumePreview data ={resumeData} template={resumeData.template} accentColor={resumeData.accent_color}
        classes='py-4 bg-white' />
      </div>
      
    </div>
  ) : (
    <div>
      {isloading ? (
  <p className="text-center mt-10">Loading...</p>
      ) : (
        <div className='flex flex-col items-center justify-center h-screen'>
        <p>Resume not found</p>
        <a href="/" className='mt-6 bg-green-500 hover:bg-green-600 text-white
        rounded-full px-6 h-9 m-1 ring-offset-1 ring-1
        ring-green-400 flex items-center transition-colors'>
          <ArrowLeftIcon className='mr-2 size-4'/>
          go to home page
        </a>
        </div>
      )}
    </div>
  )
}

export default Previewpage
