 'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';

const AddMicrobiologyReportModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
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
    specimen: '',
    result: '',
    growth: 'Growth',
    susceptible: [],
    intermediate: [],
    resistant: [],
    inCharge: '',
    pathologist: '',
    biochemist: '',
    notes: ''
  });

  const [customAntibiotics, setCustomAntibiotics] = useState([]);
  const [newAntibiotic, setNewAntibiotic] = useState('');

  const defaultAntibiotics = [
    'TIGECYCLINE', 'PIPERACILLIN TAZOBACTAM', 'CEFUROXIME',
    'COLISTIN', 'LEVOFLOXACIN', 'POLYMYXIN B', 'LINEZOLID',
    'IMIPENEM', 'OFLOXACIN', 'AMOXYCLAV', 'CEFOPERAZONE SULBACTAM',
    'NORFLOXACIN', 'NETILMICIN'
  ];

  const antibiotics = [...defaultAntibiotics, ...customAntibiotics];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAntibioticChange = (antibiotic, category) => {
    setFormData(prev => {
      const newData = { ...prev };
      // Remove from all categories first
      newData.susceptible = newData.susceptible.filter(item => item !== antibiotic);
      newData.intermediate = newData.intermediate.filter(item => item !== antibiotic);
      newData.resistant = newData.resistant.filter(item => item !== antibiotic);
      
      // Add to selected category
      if (category && !newData[category].includes(antibiotic)) {
        newData[category] = [...newData[category], antibiotic];
      }
      
      return newData;
    });
  };

  const getAntibioticCategory = (antibiotic) => {
    if (formData.susceptible.includes(antibiotic)) return 'susceptible';
    if (formData.intermediate.includes(antibiotic)) return 'intermediate';
    if (formData.resistant.includes(antibiotic)) return 'resistant';
    return '';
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
      title={initialData ? 'Edit Microbiology Report' : 'Add New Microbiology Report'}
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
              placeholder="25260/000034"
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
              placeholder="JGLLOL MUKHERREE"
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
              placeholder="25260/SH/000022"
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
              placeholder="60"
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
              placeholder="303"
            />
          </div>
        </div>

        {/* Growth Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Growth Type
          </label>
          <div className="flex space-x-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="growth"
                value="Growth"
                checked={formData.growth === 'Growth'}
                onChange={e => handleInputChange('growth', e.target.value)}
                className="mr-2"
              />
              Growth
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="growth"
                value="No Growth"
                checked={formData.growth === 'No Growth'}
                onChange={e => handleInputChange('growth', e.target.value)}
                className="mr-2"
              />
              No Growth
            </label>
          </div>
        </div>

        {/* Specimen and Result */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Specimen
            </label>
            <input
              type="text"
              value={formData.specimen}
              onChange={e => handleInputChange('specimen', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="PUS"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Result
            </label>
            <textarea
              value={formData.result}
              onChange={e => handleInputChange('result', e.target.value)}
              rows="3"
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="CULTURE SHOWS GROWTH OF KLEBSIELLA SPECIES AFTER 48 HRS OF INCUBATION"
            />
          </div>
        </div>

        {/* Antibiotic Sensitivity */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
            Antibiotic Sensitivity
          </label>
          <div className="grid grid-cols-1 gap-3">
            <div className="grid grid-cols-4 gap-2 text-xs font-medium text-center">
              <div>Antibiotic</div>
              <div className="text-green-600">Susceptible</div>
              <div className="text-yellow-600">Intermediate</div>
              <div className="text-red-600">Resistant</div>
            </div>
            {antibiotics.map(antibiotic => (
              <div key={antibiotic} className="grid grid-cols-4 gap-2 items-center">
                <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {antibiotic}
                </div>
                <div className="flex justify-center">
                  <input
                    type="radio"
                    name={`antibiotic_${antibiotic}`}
                    checked={getAntibioticCategory(antibiotic) === 'susceptible'}
                    onChange={() => handleAntibioticChange(antibiotic, 'susceptible')}
                    className="text-green-600"
                  />
                </div>
                <div className="flex justify-center">
                  <input
                    type="radio"
                    name={`antibiotic_${antibiotic}`}
                    checked={getAntibioticCategory(antibiotic) === 'intermediate'}
                    onChange={() => handleAntibioticChange(antibiotic, 'intermediate')}
                    className="text-yellow-600"
                  />
                </div>
                <div className="flex justify-center">
                  <input
                    type="radio"
                    name={`antibiotic_${antibiotic}`}
                    checked={getAntibioticCategory(antibiotic) === 'resistant'}
                    onChange={() => handleAntibioticChange(antibiotic, 'resistant')}
                    className="text-red-600"
                  />
                </div>
              </div>
            ))}
          </div>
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
              placeholder="DR SERAPAIA RAUTH CHAUHAN"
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
              placeholder="MR S R SARKAR"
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
              placeholder="DR SANCITA HAZRA"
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
            placeholder="THE TEST HAS BEEN CONDUCTED ON THE PARTICULAR SAMPLE SUBMITTED. RESULTS DEPEND UPON THE QUALITY..."
          />
        </div>
      </div>
    </AddModal>
  );
};

export default function MicrobiologyReportsPage() {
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
    toast.success('Microbiology report saved successfully!');
    setIsModalOpen(false);
  };

  const handleDelete = (refNo) => {
    if (window.confirm('Are you sure you want to delete this microbiology report?')) {
      console.log('Deleting report:', refNo);
      toast.success('Microbiology report deleted successfully!');
    }
  };

  const tableData = [
    {
      id: 1,
      refNo: '25260/000034',
      reportDate: '26/08/2025',
      patientName: 'JGLLOL MUKHERREE',
      specimen: 'PUS',
      growth: 'Growth',
      organism: 'KLEBSIELLA SPECIES',
      status: 'Completed'
    },
    {
      id: 2,
      refNo: '25259/000033',
      reportDate: '25/08/2025',
      patientName: 'RAJESH KUMAR',
      specimen: 'BLOOD',
      growth: 'No Growth',
      organism: '-',
      status: 'Completed'
    },
    {
      id: 3,
      refNo: '25258/000032',
      reportDate: '24/08/2025',
      patientName: 'MEERA PATEL',
      specimen: 'URINE',
      growth: 'Growth',
      organism: 'E. COLI',
      status: 'Pending'
    }
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
          Microbiology Reports
        </h1>
        <Button onClick={handleAddClick}>
          Add Microbiology Report
        </Button>
      </div>

      <AddMicrobiologyReportModal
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
          { key: 'specimen', label: 'Specimen' },
          { key: 'growth', label: 'Growth' },
          { key: 'organism', label: 'Organism' },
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
                    reportDate: row.reportDate === '26/08/2025' ? '2025-08-26' : '2025-08-25',
                    testDate: '2025-08-24',
                    age: '60',
                    gender: 'Male',
                    patientName: row.patientName,
                    patientIdNo: '25260/SH/000022',
                    deliveredTo: '',
                    bedNo: '303',
                    specimen: row.specimen,
                    result: 'CULTURE SHOWS GROWTH OF KLEBSIELLA SPECIES AFTER 48 HRS OF INCUBATION',
                    growth: row.growth,
                    susceptible: ['TIGECYCLINE', 'COLISTIN'],
                    intermediate: ['PIPERACILLIN TAZOBACTAM'],
                    resistant: ['CEFUROXIME', 'LEVOFLOXACIN'],
                    inCharge: 'DR SERAPAIA RAUTH CHAUHAN',
                    pathologist: 'MR S R SARKAR',
                    biochemist: 'DR SANCITA HAZRA',
                    notes: 'THE TEST HAS BEEN CONDUCTED ON THE PARTICULAR SAMPLE SUBMITTED. RESULTS DEPEND UPON THE QUALITY...'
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