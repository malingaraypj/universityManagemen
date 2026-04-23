import UpdateModal from "./UpdateStudentModal";
import { Card } from "antd";
import { useNavigate } from "react-router-dom";

export default function StudentCard({student}){
  const navigation = useNavigate()
    return <Card
          title={<div className="flex w-full justify-between">
            {student.name}            
            <div onClick={(e) => e.stopPropagation()}>
              <UpdateModal student={student} />
            </div>
          </div>}
          variant="borderless"
          hoverable
          onClick={()=> navigation(`/studentDetails/${student.studentId}`)
          }
        >
          <div className="flex gap-5">
            <div><p><strong>ID:</strong></p>
              <p><strong>Email:</strong> </p>
              <p><strong>Enrollment Date:</strong></p>
              <p><strong>GPA:</strong></p>
            </div>
            <div>
              <p> {student.studentId}</p>
              <p>{student.email}</p>
              <p>{student.enrollmentDate}</p>
              <p>{student.gpa}</p></div>
          </div>
        </Card>
}