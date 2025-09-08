 'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';

const AddHistopathologyReportModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    patientId: '',
    reportId: '',
    reportDate: '',
    patientName: '',
    age: '',
    gender: 'Male',
    doctorInCharge: '',
    specimenType: '',
    collectionDate: '',
    receivedDate: '',
    processingDate: '',
    cellularYield: '',
    cellMorphology: '',
    backgroundFindings: '',
    clinicalHistory: '',
    provisionalDiagnosis: '',
    grossDescription: '',
    microscopicFindings: '',
    diagnosis: '',
    staining: '',
    consultantPathologist: 'DR SANCHITA HAZRA',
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
      title={initialData ? 'Edit Histopathology Report' : 'Add New Histopathology Report'}
      onSubmit={handleSubmit}
    >
      <div className="space-y-6 max-h-[80vh] overflow-y-auto p-1">
        {/* Patient and Report Information */}
        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Patient & Report Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Patient ID
              </label>
              <input
                type="text"
                value={formData.patientId}
                onChange={e => handleInputChange('patientId', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="e.g., 25269/HP00771"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Report ID
              </label>
              <input
                type="text"
                value={formData.reportId}
                onChange={e => handleInputChange('reportId', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="e.g., 21134"
                required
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
                placeholder="Full Name"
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
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Age
                </label>
                <input
                  type="text"
                  value={formData.age}
                  onChange={e => handleInputChange('age', e.target.value)}
                  className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                  placeholder="e.g., 44"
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
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Doctor In-Charge
              </label>
              <input
                type="text"
                value={formData.doctorInCharge}
                onChange={e => handleInputChange('doctorInCharge', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="e.g., DR RANU DEBNATH"
              />
            </div>
          </div>
        </div>

        {/* Specimen Information */}
        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Specimen Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Specimen Type
              </label>
              <input
                type="text"
                value={formData.specimenType}
                onChange={e => handleInputChange('specimenType', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="e.g., Peritoneal Fluid for Cytology"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Collection Date
              </label>
              <input
                type="date"
                value={formData.collectionDate}
                onChange={e => handleInputChange('collectionDate', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Received Date
              </label>
              <input
                type="date"
                value={formData.receivedDate}
                onChange={e => handleInputChange('receivedDate', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Processing Date
              </label>
              <input
                type="date"
                value={formData.processingDate}
                onChange={e => handleInputChange('processingDate', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              />
            </div>
          </div>
        </div>

        {/* Clinical Information */}
        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Clinical Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Clinical History
              </label>
              <textarea
                value={formData.clinicalHistory}
                onChange={e => handleInputChange('clinicalHistory', e.target.value)}
                rows="3"
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Patient clinical history and relevant symptoms..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Provisional Diagnosis
              </label>
              <textarea
                value={formData.provisionalDiagnosis}
                onChange={e => handleInputChange('provisionalDiagnosis', e.target.value)}
                rows="2"
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Provisional clinical diagnosis..."
              />
            </div>
          </div>
        </div>

        {/* Cytology Findings */}
        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Cytology Findings</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Cellular Yield
              </label>
              <textarea
                value={formData.cellularYield}
                onChange={e => handleInputChange('cellularYield', e.target.value)}
                rows="2"
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Smear shows sparsely mixed inflammatory cells in a haemorrhagic background."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Cell Morphology
              </label>
              <textarea
                value={formData.cellMorphology}
                onChange={e => handleInputChange('cellMorphology', e.target.value)}
                rows="3"
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="No atypical cells seen."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Background Findings
              </label>
              <textarea
                value={formData.backgroundFindings}
                onChange={e => handleInputChange('backgroundFindings', e.target.value)}
                rows="3"
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Background inflammatory changes noted..."
              />
            </div>
          </div>
        </div>

        {/* Histopathological Findings */}
        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Histopathological Findings</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Gross Description
              </label>
              <textarea
                value={formData.grossDescription}
                onChange={e => handleInputChange('grossDescription', e.target.value)}
                rows="3"
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Gross examination findings..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Microscopic Findings
              </label>
              <textarea
                value={formData.microscopicFindings}
                onChange={e => handleInputChange('microscopicFindings', e.target.value)}
                rows="4"
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Detailed microscopic examination findings..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Diagnosis
              </label>
              <textarea
                value={formData.diagnosis}
                onChange={e => handleInputChange('diagnosis', e.target.value)}
                rows="3"
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Final histopathological diagnosis..."
              />
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Additional Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Staining Method
              </label>
              <input
                type="text"
                value={formData.staining}
                onChange={e => handleInputChange('staining', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="H&E, Special stains if any"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Consultant Pathologist
              </label>
              <input
                type="text"
                value={formData.consultantPathologist}
                onChange={e => handleInputChange('consultantPathologist', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="e.g., DR SANCHITA HAZRA"
              />
            </div>
          </div>
        </div>

        {/* Notes */}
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
    </AddModal>
  );
};

export default function HistopathologyReportsPage() {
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
    toast.success('Histopathology report saved successfully!');
    setIsModalOpen(false);
  };

  const handleDelete = (patientId) => {
    if (window.confirm('Are you sure you want to delete this histopathology report?')) {
      console.log('Deleting report:', patientId);
      toast.success('Histopathology report deleted successfully!');
    }
  };

  const tableData = [
    {
      id: 1,
      patientId: '25269/HP00771',
      reportId: '21134',
      reportDate: '26/08/2025',
      patientName: 'SANCHITA SEN',
      age: '44 YEARS',
      gender: 'Female',
      status: 'Completed'
    },
    {
      id: 2,
      patientId: '25268/HP00770',
      reportId: '21133',
      reportDate: '25/08/2025',
      patientName: 'AMIT SHARMA',
      age: '52 YEARS',
      gender: 'Male',
      status: 'In Progress'
    },
    {
      id: 3,
      patientId: '25267/HP00769',
      reportId: '21132',
      reportDate: '24/08/2025',
      patientName: 'PRIYA DAS',
      age: '38 YEARS',
      gender: 'Female',
      status: 'Completed'
    }
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
          Histopathology Reports
        </h1>
        <Button onClick={handleAddClick}>
          Add Histopathology Report
        </Button>
      </div>

      <AddHistopathologyReportModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingData}
      />

      <Table
        columns={[
          { key: 'patientId', label: 'Patient ID' },
          { key: 'reportId', label: 'Report ID' },
          { key: 'reportDate', label: 'Report Date' },
          { key: 'patientName', label: 'Patient Name' },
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
                    patientId: row.patientId,
                    reportId: row.reportId,
                    reportDate: '2025-08-26',
                    patientName: row.patientName,
                    age: row.age.replace(' YEARS', ''),
                    gender: row.gender,
                    doctorInCharge: 'DR RANU DEBNATH',
                    specimenType: 'Peritoneal Fluid for Cytology',
                    collectionDate: '2025-08-24',
                    receivedDate: '2025-08-24',
                    processingDate: '2025-08-25',
                    cellularYield: 'Smear shows sparsely mixed inflammatory cells in a haemorrhagic background.',
                    cellMorphology: 'No atypical cells seen.',
                    backgroundFindings: 'Haemorrhagic background with inflammatory cells.',
                    clinicalHistory: 'Patient presented with abdominal pain and distension.',
                    provisionalDiagnosis: 'Ascites - to rule out malignancy',
                    grossDescription: 'Fluid specimen received for cytological examination.',
                    microscopicFindings: 'Cytological examination shows inflammatory cells with no evidence of malignant cells.',
                    diagnosis: 'Negative for malignant cells. Inflammatory changes present.',
                    staining: 'Papanicolaou stain',
                    consultantPathologist: 'DR SANCHITA HAZRA',
                    notes: ''
                  })}
                  className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(row.patientId)}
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