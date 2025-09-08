 'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';

const AddSemenAnalysisModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    refNo: '',
    reportDate: '',
    testDate: '',
    age: '',
    gender: 'Male',
    patientName: '',
    patientId: '',
    deliveredTo: '',
    bedNo: '',
    referredBy: '',
    // Physical Examination
    volume: '',
    color: 'Greyish White',
    odour: 'Characteristic',
    viscosity: 'Normal',
    liquefaction: '15-30 minutes',
    // Microscopic Examination
    totalCount: '',
    concentration: '',
    motility: '',
    activelyMotile: '',
    sluggishlyMotile: '',
    nonMotile: '',
    morphology: '',
    normalForms: '',
    abnormalForms: '',
    // Additional Parameters
    viability: '',
    agglutination: 'Absent',
    debris: 'Few',
    epithelialCells: 'Few',
    pussCells: 'Few',
    rbcs: 'Nil',
    // Biochemical
    fructose: '',
    ph: '',
    // Notes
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
      title={initialData ? 'Edit Semen Analysis Report' : 'Add New Semen Analysis Report'}
    >
      <div className="space-y-6 max-h-[70vh] overflow-y-auto p-1">
        {/* Patient Information */}
        <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Patient Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Ref No. *
              </label>
              <input
                type="text"
                value={formData.refNo}
                onChange={e => handleInputChange('refNo', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="SA/2025/001"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Report Date *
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
                Patient Name *
              </label>
              <input
                type="text"
                value={formData.patientName}
                onChange={e => handleInputChange('patientName', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Patient Name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Patient ID No.
              </label>
              <input
                type="text"
                value={formData.patientId}
                onChange={e => handleInputChange('patientId', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Patient ID"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Age
              </label>
              <input
                type="number"
                value={formData.age}
                onChange={e => handleInputChange('age', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Age"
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
                placeholder="Delivered To"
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
                placeholder="OPD/IPD"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Referred By
              </label>
              <input
                type="text"
                value={formData.referredBy}
                onChange={e => handleInputChange('referredBy', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Dr. Name"
              />
            </div>
          </div>
        </div>

        {/* Physical Examination */}
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Physical Examination</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Volume (ml)
              </label>
              <input
                type="number"
                step="0.1"
                value={formData.volume}
                onChange={e => handleInputChange('volume', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="2.0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Color
              </label>
              <select
                value={formData.color}
                onChange={e => handleInputChange('color', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              >
                <option value="Greyish White">Greyish White</option>
                <option value="White">White</option>
                <option value="Yellow">Yellow</option>
                <option value="Brown">Brown</option>
                <option value="Red">Red</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Odour
              </label>
              <select
                value={formData.odour}
                onChange={e => handleInputChange('odour', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              >
                <option value="Characteristic">Characteristic</option>
                <option value="Foul">Foul</option>
                <option value="Sweet">Sweet</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Viscosity
              </label>
              <select
                value={formData.viscosity}
                onChange={e => handleInputChange('viscosity', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              >
                <option value="Normal">Normal</option>
                <option value="Increased">Increased</option>
                <option value="Decreased">Decreased</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Liquefaction
              </label>
              <input
                type="text"
                value={formData.liquefaction}
                onChange={e => handleInputChange('liquefaction', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="15-30 minutes"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                pH
              </label>
              <input
                type="number"
                step="0.1"
                value={formData.ph}
                onChange={e => handleInputChange('ph', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="7.2"
              />
            </div>
          </div>
        </div>

        {/* Microscopic Examination */}
        <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Microscopic Examination</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Total Count (millions/ml)
              </label>
              <input
                type="number"
                value={formData.totalCount}
                onChange={e => handleInputChange('totalCount', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="20"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Concentration (millions/ml)
              </label>
              <input
                type="number"
                value={formData.concentration}
                onChange={e => handleInputChange('concentration', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="15"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Motility (%)
              </label>
              <input
                type="number"
                value={formData.motility}
                onChange={e => handleInputChange('motility', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="40"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Actively Motile (%)
              </label>
              <input
                type="number"
                value={formData.activelyMotile}
                onChange={e => handleInputChange('activelyMotile', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="25"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Sluggishly Motile (%)
              </label>
              <input
                type="number"
                value={formData.sluggishlyMotile}
                onChange={e => handleInputChange('sluggishlyMotile', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="15"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Non-Motile (%)
              </label>
              <input
                type="number"
                value={formData.nonMotile}
                onChange={e => handleInputChange('nonMotile', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="60"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Normal Forms (%)
              </label>
              <input
                type="number"
                value={formData.normalForms}
                onChange={e => handleInputChange('normalForms', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="4"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Abnormal Forms (%)
              </label>
              <input
                type="number"
                value={formData.abnormalForms}
                onChange={e => handleInputChange('abnormalForms', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="96"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Viability (%)
              </label>
              <input
                type="number"
                value={formData.viability}
                onChange={e => handleInputChange('viability', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="58"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Agglutination
              </label>
              <select
                value={formData.agglutination}
                onChange={e => handleInputChange('agglutination', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              >
                <option value="Absent">Absent</option>
                <option value="Present">Present</option>
              </select>
            </div>
          </div>
        </div>

        {/* Additional Findings */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Additional Findings</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Debris
              </label>
              <select
                value={formData.debris}
                onChange={e => handleInputChange('debris', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              >
                <option value="Nil">Nil</option>
                <option value="Few">Few</option>
                <option value="Moderate">Moderate</option>
                <option value="Many">Many</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Epithelial Cells
              </label>
              <select
                value={formData.epithelialCells}
                onChange={e => handleInputChange('epithelialCells', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              >
                <option value="Nil">Nil</option>
                <option value="Few">Few</option>
                <option value="Moderate">Moderate</option>
                <option value="Many">Many</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Puss Cells
              </label>
              <select
                value={formData.pussCells}
                onChange={e => handleInputChange('pussCells', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              >
                <option value="Nil">Nil</option>
                <option value="Few">Few</option>
                <option value="Moderate">Moderate</option>
                <option value="Many">Many</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                RBCs
              </label>
              <select
                value={formData.rbcs}
                onChange={e => handleInputChange('rbcs', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              >
                <option value="Nil">Nil</option>
                <option value="Few">Few</option>
                <option value="Moderate">Moderate</option>
                <option value="Many">Many</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Fructose
              </label>
              <input
                type="text"
                value={formData.fructose}
                onChange={e => handleInputChange('fructose', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Positive/Negative"
              />
            </div>
          </div>
        </div>

        {/* Impression and Notes */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Impression
            </label>
            <textarea
              value={formData.impression}
              onChange={e => handleInputChange('impression', e.target.value)}
              rows="4"
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Clinical impression and findings..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Additional Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={e => handleInputChange('notes', e.target.value)}
              rows="3"
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Additional observations or recommendations..."
            />
          </div>
        </div>
      </div>
    </AddModal>
  );
};

export default function SemenAnalysisPage() {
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
    console.log('Submitted semen analysis data:', data);
    toast.success('Semen analysis report saved successfully!');
    setIsModalOpen(false);
  };

  const handleDelete = (refNo) => {
    if (window.confirm('Are you sure you want to delete this semen analysis report?')) {
      console.log('Deleting report:', refNo);
      toast.success('Semen analysis report deleted successfully!');
    }
  };

  const tableData = [
    {
      id: 1,
      refNo: 'SA/2025/001',
      reportDate: '04/09/2025',
      patientName: 'JOHN DOE',
      age: '32',
      totalCount: '18',
      motility: '45',
      status: 'Completed'
    },
    {
      id: 2,
      refNo: 'SA/2025/002',
      reportDate: '03/09/2025',
      patientName: 'MIKE SMITH',
      age: '28',
      totalCount: '22',
      motility: '52',
      status: 'Pending'
    },
    {
      id: 3,
      refNo: 'SA/2025/003',
      reportDate: '02/09/2025',
      patientName: 'ROBERT JONES',
      age: '35',
      totalCount: '15',
      motility: '38',
      status: 'Completed'
    }
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Semen Analysis Reports
        </h1>
        <Button onClick={handleAddClick}>
          Add Semen Analysis Report
        </Button>
      </div>

      <AddSemenAnalysisModal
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
          { key: 'age', label: 'Age' },
          { key: 'totalCount', label: 'Count (M/ml)' },
          { key: 'motility', label: 'Motility (%)' },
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
                    reportDate: '2025-09-04',
                    testDate: '2025-09-04',
                    age: row.age,
                    gender: 'Male',
                    patientName: row.patientName,
                    patientId: 'P123456',
                    deliveredTo: 'PATIENT',
                    bedNo: 'OPD',
                    referredBy: 'DR. SMITH',
                    volume: '3.0',
                    color: 'Greyish White',
                    odour: 'Characteristic',
                    viscosity: 'Normal',
                    liquefaction: '20 minutes',
                    totalCount: row.totalCount,
                    concentration: row.totalCount,
                    motility: row.motility,
                    activelyMotile: '30',
                    sluggishlyMotile: '15',
                    nonMotile: '55',
                    normalForms: '4',
                    abnormalForms: '96',
                    viability: '65',
                    agglutination: 'Absent',
                    debris: 'Few',
                    epithelialCells: 'Few',
                    pussCells: 'Nil',
                    rbcs: 'Nil',
                    fructose: 'Positive',
                    ph: '7.4',
                    impression: 'Normal semen analysis parameters.',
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