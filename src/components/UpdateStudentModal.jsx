import { useState } from 'react';
import { Button, Modal } from 'antd';
import { CiEdit } from "react-icons/ci";
import StudentForm from './StudentForm';


export default function UpdateStudentModal({student}){
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <Button type="text" onClick={showModal}>
        <CiEdit size={30} className=" hover:scale-120 rounded-lg " />
      </Button>
      <Modal
        title="Update student"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <StudentForm student={student} type="update" title='Update existing student' />
      </Modal>
    </>
  );
};
