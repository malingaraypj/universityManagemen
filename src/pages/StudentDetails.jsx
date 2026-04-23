// import { useEffect, useState } from "react"
// import { getStudentTranscript } from "../api/studentApi"
// import { useParams } from "react-router-dom"
import { useLoaderData } from "react-router-dom";
import { getStudentTranscript } from "../api/studentApi";
import StudentTransciptCard from "../components/StudentTranscriptCard";

export default function StudentDetails(){
    // const [studentTranscripts,setStudentTranscripts] = useState([])
    // const {studentId} = useParams();
    // useEffect(()=>{
    //     const fetchStudentTranscript = async()=>{
    //         const data = await getStudentTranscript(studentId)
    //         setStudentTranscripts(data)
    //     }

    //     fetchStudentTranscript()
    // },[studentId])

    const studentTranscripts = useLoaderData();

    if(!studentTranscripts || studentTranscripts.length==0) {
        return <div>
            No details to found
        </div>
    }
    return <div className="grid grid-cols-3">
        { studentTranscripts.map(transcript=> <StudentTransciptCard key={transcript.courseName} transcript={transcript} />)}
    </div> 
}

// eslint-disable-next-line react-refresh/only-export-components
export const loader = async ({params,request})=>{
    console.log(request);
    const studentId = params.studentId;
    const data = await getStudentTranscript(studentId)

    return data;
}