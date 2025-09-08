 'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';

const AddClinicalPathologyReportModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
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
    ipd: true,
    opd: false,
    service: '',
    // Physical Examination
    volume: '',
    colour: '',
    transparency: '',
    sediment: '',
    specificGravity: '',
    // Chemical Examination
    reaction: '',
    protein: '',
    sugar: '',
    ketoneBody: '',
    urobilinogen: '',
    bileSalt: '',
    bilePigment: '',
    phosphate: '',
    // Microscopic Examination
    pusCells: '',
    epithelialCells: '',
    roundCell: '',
    squamousCell: '',
    redBloodCells: '',
    casts: '',
    crystals: '',
    microOrganisms: '',
    refDoc: '',
    inCharge: '',
    pathologist: '',
    notes: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleServiceToggle = (service) => {
    if (service === 'ipd') {
      setFormData(prev => ({ ...prev, ipd: !prev.ipd, opd: false }));
    } else {
      setFormData(prev => ({ ...prev, opd: !prev.opd, ipd: false }));
    }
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
      title={initialData ? 'Edit Clinical Pathology Report' : 'Add New Clinical Pathology Report'}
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
              placeholder="25260/000113"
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
              placeholder="TAPAS KUMAR MAITY"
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
              placeholder="25260/SH/000839"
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
              placeholder="26"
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
              placeholder="308"
            />
          </div>
        </div>

        {/* Service Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Service Type
          </label>
          <div className="flex space-x-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={formData.ipd}
                onChange={() => handleServiceToggle('ipd')}
                className="mr-2"
              />
              IPD
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={formData.opd}
                onChange={() => handleServiceToggle('opd')}
                className="mr-2"
              />
              OPD
            </label>
          </div>
          <input
            type="text"
            value={formData.service}
            onChange={e => handleInputChange('service', e.target.value)}
            className="mt-2 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            placeholder="H392"
          />
        </div>

        {/* Physical Examination */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Physical Examination</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Volume
              </label>
              <input
                type="text"
                value={formData.volume}
                onChange={e => handleInputChange('volume', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="30 ML"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Colour
              </label>
              <input
                type="text"
                value={formData.colour}
                onChange={e => handleInputChange('colour', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="YELLOW"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Transparency
              </label>
              <input
                type="text"
                value={formData.transparency}
                onChange={e => handleInputChange('transparency', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="SLIGHTLY HAZY"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Sediment
              </label>
              <input
                type="text"
                value={formData.sediment}
                onChange={e => handleInputChange('sediment', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="SLIGHTLY PRESENT"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Specific Gravity
              </label>
              <input
                type="text"
                value={formData.specificGravity}
                onChange={e => handleInputChange('specificGravity', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="1.010"
              />
            </div>
          </div>
        </div>

        {/* Chemical Examination */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Chemical Examination</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Reaction
              </label>
              <input
                type="text"
                value={formData.reaction}
                onChange={e => handleInputChange('reaction', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="ACIDIC"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Protein (Albumin)
              </label>
              <input
                type="text"
                value={formData.protein}
                onChange={e => handleInputChange('protein', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="FAINT TRACE"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Sugar
              </label>
              <input
                type="text"
                value={formData.sugar}
                onChange={e => handleInputChange('sugar', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="ABSENT"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Ketone Body
              </label>
              <input
                type="text"
                value={formData.ketoneBody}
                onChange={e => handleInputChange('ketoneBody', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="ABSENT"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Urobilinogen
              </label>
              <input
                type="text"
                value={formData.urobilinogen}
                onChange={e => handleInputChange('urobilinogen', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="NORMAL"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Bile Salt
              </label>
              <input
                type="text"
                value={formData.bileSalt}
                onChange={e => handleInputChange('bileSalt', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="ABSENT"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Bile Pigment
              </label>
              <input
                type="text"
                value={formData.bilePigment}
                onChange={e => handleInputChange('bilePigment', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="ABSENT"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Phosphate
              </label>
              <input
                type="text"
                value={formData.phosphate}
                onChange={e => handleInputChange('phosphate', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="ABSENT"
              />
            </div>
          </div>
        </div>

        {/* Microscopic Examination */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Microscopic Examination</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Pus Cells
              </label>
              <input
                type="text"
                value={formData.pusCells}
                onChange={e => handleInputChange('pusCells', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="5 - 6/HPF"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Epithelial Cells
              </label>
              <input
                type="text"
                value={formData.epithelialCells}
                onChange={e => handleInputChange('epithelialCells', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="NIL"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Round Cell
              </label>
              <input
                type="text"
                value={formData.roundCell}
                onChange={e => handleInputChange('roundCell', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="0 - 2/HPF"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Squamous Cell
              </label>
              <input
                type="text"
                value={formData.squamousCell}
                onChange={e => handleInputChange('squamousCell', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="1 - 2/HPF"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Red Blood Cells
              </label>
              <input
                type="text"
                value={formData.redBloodCells}
                onChange={e => handleInputChange('redBloodCells', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="NOT FOUND"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Casts
              </label>
              <input
                type="text"
                value={formData.casts}
                onChange={e => handleInputChange('casts', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="NOT FOUND"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Crystals
              </label>
              <input
                type="text"
                value={formData.crystals}
                onChange={e => handleInputChange('crystals', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="NOT FOUND"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Micro Organisms
              </label>
              <input
                type="text"
                value={formData.microOrganisms}
                onChange={e => handleInputChange('microOrganisms', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="PRESENT/FEW"
              />
            </div>
          </div>
        </div>

        {/* Staff Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Referring Doctor
            </label>
            <input
              type="text"
              value={formData.refDoc}
              onChange={e => handleInputChange('refDoc', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="DR VIJAY KUMAR RAI"
            />
          </div>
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

export default function ClinicalPathologyReportsPage() {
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
    toast.success('Clinical pathology report saved successfully!');
    setIsModalOpen(false);
  };

  const handleDelete = (refNo) => {
    if (window.confirm('Are you sure you want to delete this clinical pathology report?')) {
      console.log('Deleting report:', refNo);
      toast.success('Clinical pathology report deleted successfully!');
    }
  };

  const tableData = [
    {
      id: 1,
      refNo: '25260/000113',
      reportDate: '30/08/2025',
      patientName: 'TAPAS KUMAR MAITY',
      service: 'H392',
      testType: 'Urine Analysis',
      status: 'Completed'
    },
    {
      id: 2,
      refNo: '25259/000112',
      reportDate: '29/08/2025',
      patientName: 'RAJESH KUMAR',
      service: 'OPD',
      testType: 'Blood Analysis',
      status: 'Pending'
    },
    {
      id: 3,
      refNo: '25258/000111',
      reportDate: '28/08/2025',
      patientName: 'MEERA PATEL',
      service: 'IPD',
      testType: 'Stool Analysis',
      status: 'Completed'
    }
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
          Clinical Pathology Reports
        </h1>
        <Button onClick={handleAddClick}>
          Add Clinical Pathology Report
        </Button>
      </div>

      <AddClinicalPathologyReportModal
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
          { key: 'service', label: 'Service' },
          { key: 'testType', label: 'Test Type' },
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
                    reportDate: row.reportDate === '30/08/2025' ? '2025-08-30' : '2025-08-29',
                    testDate: '2025-08-30',
                    age: '26',
                    gender: 'Male',
                    patientName: row.patientName,
                    patientIdNo: '25260/SH/000839',
                    deliveredTo: '',
                    bedNo: '308',
                    ipd: true,
                    opd: false,
                    service: row.service,
                    volume: '30 ML',
                    colour: 'YELLOW',
                    transparency: 'SLIGHTLY HAZY',
                    sediment: 'SLIGHTLY PRESENT',
                    specificGravity: '1.010',
                    reaction: 'ACIDIC',
                    protein: 'FAINT TRACE',
                    sugar: 'ABSENT',
                    ketoneBody: 'ABSENT',
                    urobilinogen: 'NORMAL',
                    bileSalt: 'ABSENT',
                    bilePigment: 'ABSENT',
                    phosphate: 'ABSENT',
                    pusCells: '5 - 6/HPF',
                    epithelialCells: 'NIL',
                    roundCell: '0 - 2/HPF',
                    squamousCell: '1 - 2/HPF',
                    redBloodCells: 'NOT FOUND',
                    casts: 'NOT FOUND',
                    crystals: 'NOT FOUND',
                    microOrganisms: 'PRESENT/FEW',
                    refDoc: 'DR VIJAY KUMAR RAI',
                    inCharge: 'DR SERAPAIA RAUTH CHAUHAN',
                    pathologist: 'MR S R SARKAR',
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