 'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';

const AddUSGReportModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    refNo: '',
    reportDate: '',
    testDate: '',
    age: '',
    gender: 'Female',
    patientName: '',
    testName: '',
    referredBy: '',
    deliveredTo: '',
    bedNo: '',
    urinaryBladder: '',
    uterus: '',
    ovaries: '',
    impression: '',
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
      title={initialData ? 'Edit USG Report' : 'Add New USG Report'}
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
              placeholder="25260/000438"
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
              placeholder="SRILONI OPD"
              required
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
              placeholder="23"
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
              Test Name
            </label>
            <input
              type="text"
              value={formData.testName}
              onChange={e => handleInputChange('testName', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="ULTRASONOGRAPHY OF LOWER ABDOMEN"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Referred By
            </label>
            <input
              type="text"
              value={formData.referredBy}
              onChange={e => handleInputChange('referredBy', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="DR SUBHASH HALDER"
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
              placeholder="SHREYA GHOSH"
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
              placeholder="OPD"
            />
          </div>
        </div>

        {/* USG Findings */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Urinary Bladder
            </label>
            <textarea
              value={formData.urinaryBladder}
              onChange={e => handleInputChange('urinaryBladder', e.target.value)}
              rows="3"
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Uterus
            </label>
            <textarea
              value={formData.uterus}
              onChange={e => handleInputChange('uterus', e.target.value)}
              rows="3"
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Ovaries
            </label>
            <textarea
              value={formData.ovaries}
              onChange={e => handleInputChange('ovaries', e.target.value)}
              rows="3"
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Impression
            </label>
            <textarea
              value={formData.impression}
              onChange={e => handleInputChange('impression', e.target.value)}
              rows="3"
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

export default function USGReportsPage() {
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
    toast.success('USG report saved successfully!');
    setIsModalOpen(false);
  };

  const handleDelete = (refNo) => {
    if (window.confirm('Are you sure you want to delete this USG report?')) {
      console.log('Deleting report:', refNo);
      toast.success('USG report deleted successfully!');
    }
  };

  const tableData = [
    {
      id: 1,
      refNo: '25260/000438',
      reportDate: '11/08/2025',
      patientName: 'SRILONI OPD',
      testName: 'ULTRASONOGRAPHY OF LOWER ABDOMEN',
      age: '23',
      gender: 'Female',
      status: 'Completed'
    },
    {
      id: 2,
      refNo: '25259/000437',
      reportDate: '10/08/2025',
      patientName: 'RAJESH KUMAR',
      testName: 'ABDOMINAL USG',
      age: '45',
      gender: 'Male',
      status: 'Pending'
    },
    {
      id: 3,
      refNo: '25258/000436',
      reportDate: '09/08/2025',
      patientName: 'MEERA PATEL',
      testName: 'PELVIC USG',
      age: '28',
      gender: 'Female',
      status: 'Completed'
    }
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
          USG Reports
        </h1>
        <Button onClick={handleAddClick}>
          Add USG Report
        </Button>
      </div>

      <AddUSGReportModal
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
          { key: 'testName', label: 'Test Name' },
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
                  onClick={() => handleEditClick({
                    refNo: row.refNo,
                    reportDate: row.reportDate === '11/08/2025' ? '2025-08-11' : '2025-08-10',
                    testDate: '2025-08-08',
                    age: row.age,
                    gender: row.gender,
                    patientName: row.patientName,
                    testName: row.testName,
                    referredBy: 'DR SUBHASH HALDER',
                    deliveredTo: 'SHREYA GHOSH',
                    bedNo: '',
                    urinaryBladder: 'The urinary bladder is smooth in outline & distends well. Wall thickness appears normal. No intra luminal pathology (calculus/mass) could be detected. There is no significant post void residual urine.',
                    uterus: 'Normal in size, shape, position and echogenicity. No focal SOL is noted. Midline endometrial echo of uterus is normal. Uterine cavity is empty.',
                    ovaries: 'Both ovaries are mildly enlarged in size. Multiple tiny cysts are present in both ovaries. Little fluid (6 - 7 cc) is seen in right ovary, extended upto POD.',
                    impression: '• Bilateral polycystic ovaries.\n• Little fluid (6 - 7 cc) collection at right ovarian region, extended upto POD.',
                    notes: ''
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