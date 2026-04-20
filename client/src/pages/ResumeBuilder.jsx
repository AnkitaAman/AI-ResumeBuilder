import { ArrowLeftIcon } from 'lucide-react'
import React, { useState, useEffect } from 'react'
import { Link,useParams } from 'react-router-dom'
import { dummyResumeData } from '../assets/assets'

const ResumeBuilder = () => {
  const { resumeId } = useParams()

  const [resumeData,setresumeData] = useState({
    _id:'',
    title: '',
    personal_info:{},
    professional_summary:"",
    experience:[],
    education:[],
    project:[],
    skills:[],
    tempelate:[],
    accent_color:"#3B82F6",
    public: false,
  })

  const loadExitingResume = async () =>{
    const resume = dummyResumeData.find(resume => resume._id === resumeId)
    if(resume){
      setresumeData(resume)
      document.title = resume.title
    }
  }

  useEffect(()=>{
    loadExitingResume()
  },[])

  return (
    <div>
      <div>
        {/* ✅ FIXED LINK */}
        <Link to={'/app'} className='inline-flex gap-2 items-center text-slate-500 hover:text-slate-700 transition-all'>
          <ArrowLeftIcon className="size-4"/>
          Back to Dashboard
        </Link>
      </div>
    </div>
  )
}

export default ResumeBuilder