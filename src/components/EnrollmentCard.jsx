import { Card } from "antd";

function EnrollmentCard({enrollment}) {
    return <Card title={<div className="flex justify-between bg-stone-50 p-6 m-0 rounded-lg">
        <div>{enrollment.student.name}</div>
        <div className={`px-3 py-1 rounded-lg text-white ${enrollment.status === 'COMPLETED' ? 'bg-green-400' : enrollment.status === 'DROPPED'? 'bg-red-400' : 'bg-blue-300' }`}>
            {enrollment.status}</div>
    </div>} >
        <div className="flex gap-5">
        <div>
            <p><strong>Student Id: </strong></p>
            <p><strong>Enrollment ID: </strong></p>
            <p><strong>Enrollment Date: </strong></p>
            <p><strong>Course</strong></p>
            <p><strong>Credit</strong></p>
            <p><strong>GPA</strong></p>
            <p><strong>Instructor</strong></p>
        </div>
        <div>
            <p>{enrollment.student.studentId}</p>
            <p>{enrollment.enrollmentId}</p>
            <p>{enrollment.student.enrollmentDate}</p>
            <p>{enrollment.course.courseName}</p>
            <p>{enrollment.course.credits}</p>
            <p>{enrollment.student.gpa}</p>
            <p>{enrollment.course.instructor}</p>
        </div>

        </div>
    </Card>
}

export default EnrollmentCard;