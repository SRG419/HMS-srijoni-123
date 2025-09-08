 'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';

const AddBloodExaminationModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    refNo: '',
    reportDate: '',
    testDate: '',
    age: '',
    gender: 'Female',
    patientName: '',
    patientIdNo: '',
    deliveredTo: '',
    bedNo: '',
    doctorInCharge: '',
    selectedTests: [],
    testResults: {},
    pathologist: '',
    biochemist: '',
    notes: '',
    status: 'Pending'
  });

  const bloodTests = [
    {
      category: 'Blood Group & Typing',
      tests: ['Rh (D) TYPING', 'ABO Blood Group', 'Cross Matching']
    },
    {
      category: 'Serology Tests',
      tests: ['TYPHOID (IgM ANTIBODY)', 'HbsAg', 'HIV I & II', 'HCV', 'VDRL']
    },
    {
      category: 'Coagulation Tests',
      tests: ['COOMBS TEST DIRECT', 'COOMBS TEST INDIRECT', 'PROTHROMBIN TIME (P - TIME)']
    },
    {
      category: 'Pregnancy & Hormones',
      tests: ['PREGNANCY TEST', 'Beta HCG']
    },
    {
      category: 'Specialized Tests',
      tests: ['APTT TEST', 'D-DIMER', 'Troponin I', 'CRP']
    }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTestSelection = (test, isSelected) => {
    setFormData(prev => {
      const newSelectedTests = isSelected 
        ? [...prev.selectedTests, test]
        : prev.selectedTests.filter(t => t !== test);
      
      const newTestResults = { ...prev.testResults };
      if (isSelected) {
        newTestResults[test] = '';
      } else {
        delete newTestResults[test];
      }

      return {
        ...prev,
        selectedTests: newSelectedTests,
        testResults: newTestResults
      };
    });
  };

  const handleTestResultChange = (test, result) => {
    setFormData(prev => ({
      ...prev,
      testResults: {
        ...prev.testResults,
        [test]: result
      }
    }));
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
      title={initialData ? 'Edit Blood Examination Report' : 'Add New Blood Examination Report'}
    >
      <div className="space-y-4 max-h-[70vh] overflow-y-auto p-1">
        {/* Patient and Report Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Ref No.
            </label>
            <input
              type="text"
              value={formData.refNo}
              onChange={e => handleInputChange('refNo', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="2223/SHH/01159"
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
              placeholder="DIPALI AMIT JANKAR"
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
              placeholder="2223/PR00005"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Age
            </label>
            <input
              type="text"
              value={formData.age}
              onChange={e => handleInputChange('age', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="35"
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
              <option value="Baby">Baby</option>
              <option value="Children">Children</option>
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
              placeholder="BIO DIPALI AMIT JANKAR"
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
              placeholder="408"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Doctor In Charge
            </label>
            <input
              type="text"
              value={formData.doctorInCharge}
              onChange={e => handleInputChange('doctorInCharge', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="DR KAKALI MUKHERJEE"
            />
          </div>
        </div>

        {/* Test Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
            Select Tests
          </label>
          <div className="space-y-4">
            {bloodTests.map(category => (
              <div key={category.category} className="border rounded-lg p-4 dark:border-gray-600">
                <h3 className="font-medium text-gray-900 dark:text-white mb-3">
                  {category.category}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {category.tests.map(test => (
                    <label key={test} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.selectedTests.includes(test)}
                        onChange={e => handleTestSelection(test, e.target.checked)}
                        className="mr-2"
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">{test}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Test Results */}
        {formData.selectedTests.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
              Test Results
            </label>
            <div className="space-y-3">
              {formData.selectedTests.map(test => (
                <div key={test} className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center p-3 border rounded dark:border-gray-600">
                  <div className="font-medium text-gray-700 dark:text-gray-300">
                    {test}
                  </div>
                  <input
                    type="text"
                    value={formData.testResults[test] || ''}
                    onChange={e => handleTestResultChange(test, e.target.value)}
                    className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                    placeholder="Enter result..."
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Staff Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              placeholder="DR SANJITA HAZRA"
            />
          </div>
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Status
          </label>
          <select
            value={formData.status}
            onChange={e => handleInputChange('status', e.target.value)}
            className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Reported">Reported</option>
          </select>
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
            placeholder="Additional observations or instructions..."
          />
        </div>
      </div>
    </AddModal>
  );
};

export default function BloodExaminationPage() {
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
    toast.success('Blood examination report saved successfully!');
    setIsModalOpen(false);
  };

  const handleDelete = (refNo) => {
    if (window.confirm('Are you sure you want to delete this blood examination report?')) {
      console.log('Deleting report:', refNo);
      toast.success('Blood examination report deleted successfully!');
    }
  };

  const tableData = [
    {
      id: 1,
      refNo: '2223/SHH/01159',
      reportDate: '01/11/2022',
      patientName: 'DIPALI AMIT JANKAR',
      testsPerformed: 'Blood Group, HbsAg, HIV',
      status: 'Completed',
      doctorInCharge: 'DR KAKALI MUKHERJEE'
    },
    {
      id: 2,
      refNo: '2223/SHH/01160',
      reportDate: '02/11/2022',
      patientName: 'RAJESH KUMAR SINGH',
      testsPerformed: 'TYPHOID, VDRL, HCV',
      status: 'Pending',
      doctorInCharge: 'DR SANJAY SHARMA'
    },
    {
      id: 3,
      refNo: '2223/SHH/01161',
      reportDate: '03/11/2022',
      patientName: 'MEERA DEVI PATEL',
      testsPerformed: 'Pregnancy Test, Beta HCG',
      status: 'In Progress',
      doctorInCharge: 'DR PRIYA MEHTA'
    }
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
          Blood Examination Reports
        </h1>
        <Button onClick={handleAddClick}>
          Add Blood Examination Report
        </Button>
      </div>

      <AddBloodExaminationModal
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
          { key: 'testsPerformed', label: 'Tests Performed' },
          { key: 'status', label: 'Status' },
          { key: 'doctorInCharge', label: 'Doctor In Charge' },
          { 
            key: 'actions', 
            label: 'Actions', 
            sortable: false,
            render: (row) => (
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEditClick({
                    refNo: row.refNo,
                    reportDate: '2022-11-01',
                    testDate: '2022-11-01',
                    age: '35',
                    gender: 'Female',
                    patientName: row.patientName,
                    patientIdNo: '2223/PR00005',
                    deliveredTo: 'BIO DIPALI AMIT JANKAR',
                    bedNo: '408',
                    doctorInCharge: row.doctorInCharge,
                    selectedTests: ['Rh (D) TYPING', 'HbsAg', 'HIV I & II'],
                    testResults: {
                      'Rh (D) TYPING': 'Positive',
                      'HbsAg': 'Non-Reactive',
                      'HIV I & II': 'Non-Reactive'
                    },
                    pathologist: 'MR S.R.SARKAR',
                    biochemist: 'DR SANJITA HAZRA',
                    notes: '',
                    status: row.status
                  })}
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