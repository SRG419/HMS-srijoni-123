'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';

const AddOtherReportModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    refNo: '',
    reportDate: '',
    testDate: '',
    patientName: '',
    patientIdNo: '',
    deliveredTo: '',
    age: '',
    ageUnit: 'YEARS',
    gender: 'Female',
    reportHeader: 'OTHER REPORT',
    reportBody: '',
    inCharge: '',
    biochemist: '',
    notes: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <AddModal
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      title={initialData ? 'Edit Other Report' : 'Add New Other Report'}
    >
      <div className="space-y-6 max-h-[80vh] overflow-y-auto p-1">
        {/* Patient and Report Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Ref No.
            </label>
            <input
              type="text"
              value={formData.refNo}
              onChange={e => handleInputChange('refNo', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="25260/000784"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Report Date
            </label>
            <input
              type="date"
              value={formData.reportDate}
              onChange={e => handleInputChange('reportDate', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Test Date
            </label>
            <input
              type="date"
              value={formData.testDate}
              onChange={e => handleInputChange('testDate', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Patient Name
            </label>
            <input
              type="text"
              value={formData.patientName}
              onChange={e => handleInputChange('patientName', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="MAHUREEN KALAM"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Patient ID No.
            </label>
            <input
              type="text"
              value={formData.patientIdNo}
              onChange={e => handleInputChange('patientIdNo', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="SDO/25260/2178"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Delivered To
            </label>
            <input
              type="text"
              value={formData.deliveredTo}
              onChange={e => handleInputChange('deliveredTo', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Age
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={formData.age}
                onChange={e => handleInputChange('age', e.target.value)}
                className="mt-1 block w-2/3 rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="38"
              />
              <select
                value={formData.ageUnit}
                onChange={e => handleInputChange('ageUnit', e.target.value)}
                className="mt-1 block w-1/3 rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              >
                <option value="YEARS">YEARS</option>
                <option value="MONTHS">MONTHS</option>
                <option value="DAYS">DAYS</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Gender
            </label>
            <div className="mt-1 flex gap-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="Male"
                  checked={formData.gender === 'Male'}
                  onChange={e => handleInputChange('gender', e.target.value)}
                  className="mr-2"
                />
                Male
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="Female"
                  checked={formData.gender === 'Female'}
                  onChange={e => handleInputChange('gender', e.target.value)}
                  className="mr-2"
                />
                Female
              </label>
            </div>
          </div>
        </div>

        {/* Report Header */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Report Header
          </label>
          <input
            type="text"
            value={formData.reportHeader}
            onChange={e => handleInputChange('reportHeader', e.target.value)}
            className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
          />
        </div>

        {/* Report Body */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Report Body
          </label>
          <textarea
            value={formData.reportBody}
            onChange={e => handleInputChange('reportBody', e.target.value)}
            rows="10"
            className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            placeholder="Enter the report details here..."
          />
        </div>

        {/* Report Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              In Charge
            </label>
            <input
              type="text"
              value={formData.inCharge}
              onChange={e => handleInputChange('inCharge', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Biochemist
            </label>
            <input
              type="text"
              value={formData.biochemist}
              onChange={e => handleInputChange('biochemist', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
        </div>

        {/* Additional Notes */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Additional Notes
          </label>
          <textarea
            value={formData.notes}
            onChange={e => handleInputChange('notes', e.target.value)}
            rows="3"
            className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            placeholder="Additional observations or notes..."
          />
        </div>
      </div>
    </AddModal>
  );
};

export default function OtherReportsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingData, setEditingData] = useState(null);

  const handleAddClick = () => {
    setEditingData(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (data) => {
    setEditingData(data);
    setIsModalOpen(true);
  };

  const handleSubmit = (data) => {
    console.log('Submitted data:', data);
    toast.success('Other report saved successfully!');
    setIsModalOpen(false);
  };

  const handleDelete = (refNo) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      console.log('Deleting report:', refNo);
      toast.success('Report deleted successfully!');
    }
  };

  const tableData = [
    {
      id: 1,
      refNo: '25260/000784',
      reportDate: '01/09/2025',
      patientName: 'MAHUREEN KALAM',
      patientIdNo: 'SDO/25260/2178',
      age: '38',
      gender: 'Female',
      status: 'Completed'
    },
    {
      id: 2,
      refNo: '25259/000783',
      reportDate: '31/08/2025',
      patientName: 'RAJESH KUMAR',
      patientIdNo: 'SDO/25259/2177',
      age: '45',
      gender: 'Male',
      status: 'Pending'
    },
    {
      id: 3,
      refNo: '25258/000782',
      reportDate: '30/08/2025',
      patientName: 'PRIYA SHARMA',
      patientIdNo: 'SDO/25258/2176',
      age: '32',
      gender: 'Female',
      status: 'Completed'
    }
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
          Other Reports
        </h1>
        <Button onClick={handleAddClick}>
          Add Other Report
        </Button>
      </div>

      <AddOtherReportModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingData}
      />

      <Table
        columns={[
          { key: 'refNo', label: 'Ref No.' },
          { key: 'reportDate', label: 'Report Date' },
          { key: 'patientName', label: 'Patient Name' },
          { key: 'patientIdNo', label: 'Patient ID No.' },
          { key: 'age', label: 'Age' },
          { key: 'gender', label: 'Gender' },
          { key: 'status', label: 'Status' },
          { 
            key: 'actions', 
            label: 'Actions', 
            sortable: false,
            render: (row) => (
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEditClick(row)}
                  className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(row.refNo)}
                  className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                >
                  Delete
                </button>
                <button className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300">
                  Print
                </button>
              </div>
            )
          }
        ]}
        data={tableData}
      />
    </div>
  );
}