import React from 'react';
import { Select, Space } from 'antd';

const EnrollmentStatusSelection = ({onStatusChange}) => {

  return <Space>
    <Select
      defaultValue="ALL"
      style={{ width: 120 }}
      onChange={(value)=>onStatusChange(value)}
      options={[
        { value: 'COMPLETED', label: 'Completed' },
        { value: 'DROPPED', label: 'Dropped' },
        { value: 'ACTIVE', label: 'Active' },
        { value: '', label:'All'}
      ]}
    />
  </Space>
}
export default EnrollmentStatusSelection;