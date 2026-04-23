import { Button, Input } from "antd";
import {Card} from "antd";
import { DatePicker } from "antd";
import {  useEffect, useState } from "react";
import {  createStudent, updateStudent } from "../api/studentApi";
import dayjs from "dayjs";

export default function StudentForm({student: data,type,title = "add Student"}){
    const [student,setStudent] = useState({
        studentId:"",
        name: "",
        email:"",
        enrollmentDate:"",
        gpa:""
    })

    useEffect(()=>{
        function initializeStudentForUpdate(){
            setStudent(data);
        }
        if(type == 'update' && data){
            initializeStudentForUpdate()
        }
    },[data,type])

    const handleOnchange = (e)=>{
        setStudent(prev=>({
            ...prev,
            [e.target.name]:e.target.value,
        }))
    }

    const handleDateChange = (date,datestring)=>{
        console.log(datestring)
        setStudent(prev=>({
            ...prev,
            enrollmentDate: datestring
        }))
    }

    const handleOnSubmit = async (e)=>{
        e.preventDefault();
        console.log(student)

        let data;
        if(type === 'create')
            data = await createStudent(student);
        else if(type === 'update')
            data = await updateStudent(student,student.studentId);
        console.log(data)

        if(type==='create')
            setStudent({
                studentId:"",
                name: "",
                email:"",
                enrollmentDate:"", 
                gpa:""
            })
    }

    return <div className="flex justify-center items-start pt-32">
        <Card className="w-100 h-100" title={title}>
            <form onSubmit={handleOnSubmit} className="flex flex-col gap-3">
                <Input value={student.studentId} name="studentId" onChange={handleOnchange} placeholder="Student Id" />
                <Input value={student.name} name="name" onChange={handleOnchange} placeholder="student name" />
                <Input value={student.email} name="email" onChange={handleOnchange} placeholder="Email" />
                <DatePicker value={student.enrollmentDate? dayjs(student.enrollmentDate) : null} name="enrollmentDate" onChange={handleDateChange} placeholder="Enrollment Date" />
                <Input value={student.gpa} name="gpa" onChange={handleOnchange}  placeholder="GPA" />

                <Button htmlType="reset"  variant="solid" color="red">Cancel</Button>
                <Button htmlType="submit" type="primary" variant="solid" color="green">Submit</Button>
            </form>
        </Card>
    </div>
}