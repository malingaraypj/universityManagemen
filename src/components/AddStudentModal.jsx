import { useState } from 'react';
import { Button, Modal } from 'antd';
import StudentForm from './StudentForm';


export default function AddStudentModal({student}){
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
      <Button variant='solid' color='blue' type="text" onClick={showModal}>
        Add Student
      </Button>
      <Modal
        title="Adding new Student"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <StudentForm student={student} type="create" title='add new student' />
      </Modal>
    </>
  );
};
