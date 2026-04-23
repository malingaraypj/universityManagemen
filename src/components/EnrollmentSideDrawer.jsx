import React, { useState } from 'react';
import { Button, Drawer } from 'antd';
import EnrollmentStatusSelection from './EnrollmentStatusSelection';

const EnrollmentSideDrawer = ({onStatusChange}) => {
  const [open, setOpen] = useState(false);

  const showDrawer = () => {
    setOpen(true);
  };
  const onClose = () => {
    setOpen(false);
  };
  return (
    <>
      <Button type="primary" onClick={showDrawer}>
        Customize search
      </Button>
      <Drawer
        title="Customize search"
        closable={{ 'aria-label': 'Close Button' }}
        onClose={onClose}
        open={open}
      >
        <EnrollmentStatusSelection onStatusChange={onStatusChange} />
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
      </Drawer>
    </>
  );
};
export default EnrollmentSideDrawer;