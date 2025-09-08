'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';

const AddHormoneReport2Modal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData ? {
    refNo: initialData.refNo,
    reportDate: initialData.reportDate,
    testDate: initialData.testDate,
    age: initialData.age,
    gender: initialData.gender,
    patientName: initialData.patientName,
    patientIdNo: initialData.patientIdNo,
    deliveredTo: initialData.deliveredTo,
    bedNo: initialData.bedNo,
    inCharge: initialData.inCharge,
    pathologist: initialData.pathologist,
    biochemist: initialData.biochemist,
    notes: initialData.notes,
  } : {
    refNo: '',
    reportDate: '',
    testDate: '',
    age: '',
    gender: 'Female',
    patientName: '',
    patientIdNo: '',
    deliveredTo: '',
    bedNo: '',
    inCharge: '',
    pathologist: '',
    biochemist: '',
    notes: ''
  });

  const [testResults, setTestResults] = useState(initialData ? initialData.tests : []);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTestResultChange = (index, field, value) => {
    const newTestResults = [...testResults];
    newTestResults[index][field] = value;
    setTestResults(newTestResults);
  };

  const addTestResult = () => {
    setTestResults([...testResults, { description: '', type: '', detail: '', referenceRange: '', msr: '', reportId: '' }]);
  };

  const removeTestResult = (index) => {
    const newTestResults = testResults.filter((_, i) => i !== index);
    setTestResults(newTestResults);
  };

  const handleSubmit = () => {
    onSubmit({ ...formData, tests: testResults });
  };

  return (
    <AddModal
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      title={initialData ? 'Edit Hormone Report 2' : 'Add New Hormone Report 2'}
    >
      <div className="space-y-4 max-h-[70vh] overflow-y-auto p-1">
        {/* Patient and Report Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Age
            </label>
            <input
              type="text"
              value={formData.age}
              onChange={e => handleInputChange('age', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="37"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Gender
            </label>
            <select
              value={formData.gender}
              onChange={e => handleInputChange('gender', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            >
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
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
              placeholder="MONALISA DEY"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Bed No.
            </label>
            <input
              type="text"
              value={formData.bedNo}
              onChange={e => handleInputChange('bedNo', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
        </div>

        {/* Hormone Test Results Table */}
        <div className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-700">
          <h3 className="text-md font-medium text-gray-700 dark:text-gray-300 mb-4">
            Hormone Test Results
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr>
                  <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Description</th>
                  <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Type</th>
                  <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Detail</th>
                  <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Reference Range</th>
                  <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">MSR</th>
                  <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Report ID</th>
                  <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {testResults.map((test, index) => (
                  <tr key={index}>
                    <td><input type="text" value={test.description} onChange={(e) => handleTestResultChange(index, 'description', e.target.value)} className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800" /></td>
                    <td><input type="text" value={test.type} onChange={(e) => handleTestResultChange(index, 'type', e.target.value)} className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800" /></td>
                    <td><input type="text" value={test.detail} onChange={(e) => handleTestResultChange(index, 'detail', e.target.value)} className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800" /></td>
                    <td><input type="text" value={test.referenceRange} onChange={(e) => handleTestResultChange(index, 'referenceRange', e.target.value)} className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800" /></td>
                    <td><input type="text" value={test.msr} onChange={(e) => handleTestResultChange(index, 'msr', e.target.value)} className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800" /></td>
                    <td><input type="text" value={test.reportId} onChange={(e) => handleTestResultChange(index, 'reportId', e.target.value)} className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800" /></td>
                    <td><button onClick={() => removeTestResult(index)} className="text-red-500">Remove</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button onClick={addTestResult} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Add Row</button>
        </div>

        {/* Staff Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              In Charge/Pathologist
            </label>
            <input
              type="text"
              value={formData.inCharge}
              onChange={e => handleInputChange('inCharge', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="DR SUBHASH HALDER"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Pathologist
            </label>
            <input
              type="text"
              value={formData.pathologist}
              onChange={e => handleInputChange('pathologist', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="MR S.R.SARKAR"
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
              placeholder="DR SANCHITA HAZRA"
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
            placeholder="REFERENCE LIMITS MENTIONED HEREIN ARE IN ACCORDANCE WITH THE LITERATURE PROVIDED ALONG..."
          />
        </div>
      </div>
    </AddModal>
  );
};

export default function HormoneReport2Page() {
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
    console.log('Submitted hormone report 2 data:', data);
    toast.success('Hormone report 2 saved successfully!');
    setIsModalOpen(false);
  };

  const handleDelete = (refNo) => {
    if (window.confirm('Are you sure you want to delete this hormone report?')) {
      console.log('Deleting hormone report:', refNo);
      toast.success('Hormone report deleted successfully!');
    }
  };

  const tableData = [
    {
      id: 1,
      refNo: '25260T000124',
      reportDate: '19/08/2025',
      patientName: 'SRUJONI OPD',
      test: 'BETA HCG',
      value: '915',
      unit: 'mIU/ml',
      range: 'Normal gestation (mIU/ml)',
      status: 'Completed',
      reportId: 'H232',
      tests: [
        { description: 'BETA HCG', type: 'Hormone', detail: '915', referenceRange: 'Normal gestation (mIU/ml)', msr: 'mIU/ml', reportId: 'H232' }
      ]
    },
    {
      id: 2,
      refNo: '25259T000123',
      reportDate: '18/08/2025',
      patientName: 'PRIYA SHARMA',
      test: 'BETA HCG',
      value: '2.1',
      unit: 'mIU/ml',
      range: 'Normal Male/Female: <5.0',
      status: 'Completed',
      reportId: 'H231',
      tests: [
        { description: 'BETA HCG', type: 'Hormone', detail: '2.1', referenceRange: 'Normal Male/Female: <5.0', msr: 'mIU/ml', reportId: 'H231' }
      ]
    },
    {
      id: 3,
      refNo: '25258T000122',
      reportDate: '17/08/2025',
      patientName: 'ANITA GUPTA',
      test: 'BETA HCG',
      value: '1250',
      unit: 'mIU/ml',
      range: '5-6 weeks: 850-20800',
      status: 'Pending',
      reportId: 'H230',
      tests: [
        { description: 'BETA HCG', type: 'Hormone', detail: '1250', referenceRange: '5-6 weeks: 850-20800', msr: 'mIU/ml', reportId: 'H230' }
      ]
    }
  ];

  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
          Hormone Reports - 2 (Beta HCG)
        </h1>
        <Button onClick={handleAddClick}>
          Add Hormone Report
        </Button>
      </div>

      <AddHormoneReport2Modal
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
          { key: 'test', label: 'Test' },
          { key: 'value', label: 'Value' },
          { key: 'unit', label: 'Unit' },
          { key: 'range', label: 'Reference Range' },
          { key: 'status', label: 'Status' },
          { key: 'reportId', label: 'Report ID' },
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