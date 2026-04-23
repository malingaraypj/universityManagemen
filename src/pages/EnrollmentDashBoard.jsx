import { useEffect, useState } from "react";
import { getAllEnrollments } from "../api/enrollmentApi";
import EnrollmentCard from "../components/EnrollmentCard";
import EnrollmentSideDrawer from "../components/EnrollmentSideDrawer";

function EnrollmentDashBoard() {
    const [enrollments, setEnrollments] = useState([]);
    const [selectedStatus, setSelectedStatus] = useState("");
    useEffect(()=>{
        const initializeEnrollments = async()=>{
            const data = await getAllEnrollments(selectedStatus);
            setEnrollments(data);
        }

        initializeEnrollments();
    },[selectedStatus])

    if(enrollments.length == 0) {
        return <div>
        No enrollments yet
    </div>
    }
    return<div>
        <div className="p-5">
            <EnrollmentSideDrawer onStatusChange={setSelectedStatus} />
        </div>
        <div className="grid grid-cols-3 p-5 gap-5">
            {enrollments.map(enrollment=><EnrollmentCard enrollment={enrollment} />)}
        </div>
    </div> 
}

export default EnrollmentDashBoard;