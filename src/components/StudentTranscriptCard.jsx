import { Card } from "antd";

export default function StudentTransciptCard({transcript}){
    return <Card title={transcript.courseName}>
            <p><strong>CourseCode</strong> : {transcript.courseCode}</p>
            <p><strong>Credits</strong> : {transcript.credits}</p>
            <p><strong>EnrollmentDate</strong> : {transcript.enrollmentDate}</p>
            <p><strong>Instructor</strong> : {transcript.instructor}</p>
            <p><strong>LetterGrade</strong> : {transcript.letterGrade}</p>
            <p><strong>Score</strong> : {transcript.score}</p>
            <p><strong>Status</strong> : {transcript.status}</p>
        </Card>
}