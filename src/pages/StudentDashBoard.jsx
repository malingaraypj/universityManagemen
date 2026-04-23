import { Input } from "antd";
import { useEffect, useState } from "react";
import { getAllStudents, searchStudentsByEmailAndName } from "../api/studentApi";
import StudentCard from "../components/StudentCard";
import AddStudentModal from "../components/AddStudentModal";
import PaginationComponent from "../components/PaginationComponent";

const {Search} = Input;

const StudentDashBoard = () => {
  const [students, setStudents] = useState([]);
  useEffect(()=>{
    const fetchStudents = async()=>{
      const data = await getAllStudents();
      setStudents(data);
    }

    fetchStudents();
  },[])

  const handleSearch = async(val)=>{
    if(val === "") return;
    const data = await searchStudentsByEmailAndName(val)

    if(data)
      setStudents([data])
  }
  return <div className="p-5">
    <div className="flex gap-5 justify-around">
      <div className="w-140">
      <Search
        placeholder="input search text"
        allowClear
        enterButton="Search"
        onSearch={handleSearch}
      />
      </div>
      <AddStudentModal />
    </div>

    <div className="grid grid-cols-3 p-5 gap-3">
      {students && students.map(student=> <StudentCard key={student.studentId} student={student} />)}
    </div>
    <div className="flex justify-center">
      <PaginationComponent />
    </div>
  </div>
}

export default StudentDashBoard;