'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';

const AddXRayExaminationModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    refNo: '',
    reportDate: new Date().toISOString().split('T')[0],
    testDate: new Date().toISOString().split('T')[0],
    age: '',
    patientName: '',
    bedNo: '',
    refDoctor: '',
    examType: 'X-RAY CHEST A-P VIEW',
    bodyPart: 'CHEST',
    clinicalHistory: '',
    description: '',
    radiologist: 'DR. S.K. GHOSH',
    notes: '',
    status: 'Normal',
    sampleCollectedAtLab: false
  });

  const xrayTypes = ['X-RAY CHEST A-P VIEW', 'X-RAY KUB', 'X-RAY SKULL'];
  const bodyParts = ['CHEST', 'ABDOMEN', 'SKULL', 'SPINE', 'LIMBS'];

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
      title={initialData ? 'Edit X-Ray Report' : 'Add New X-Ray Report'}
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
              placeholder="25260000198"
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
              placeholder="MRINAL KANTI GHOSH"
              required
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
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="65"
              />
              <select className="mt-1 block w-24 rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800">
                <option>YEARS</option>
                <option>MONTHS</option>
                <option>DAYS</option>
              </select>
            </div>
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
              placeholder="204"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Ref. Doctor
            </label>
            <input
              type="text"
              value={formData.refDoctor}
              onChange={e => handleInputChange('refDoctor', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="DR AMIT SEN"
            />
          </div>
        </div>

        {/* Examination Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Exam Type
            </label>
            <select
              value={formData.examType}
              onChange={e => handleInputChange('examType', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            >
              {xrayTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Body Part
            </label>
            <select
              value={formData.bodyPart}
              onChange={e => handleInputChange('bodyPart', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            >
              {bodyParts.map(part => (
                <option key={part} value={part}>{part}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Clinical History */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Clinical History
          </label>
          <textarea
            value={formData.clinicalHistory}
            onChange={e => handleInputChange('clinicalHistory', e.target.value)}
            rows="2"
            className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            placeholder="Enter clinical history"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={e => handleInputChange('description', e.target.value)}
            rows="4"
            className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            placeholder="Enter description"
          />
        </div>

        {/* Radiologist */}
        <div className="grid grid-cols-1">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Radiologist
            </label>
            <input
              type="text"
              value={formData.radiologist}
              onChange={e => handleInputChange('radiologist', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="DR. S.K. GHOSH"
            />
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Notes
          </label>
          <textarea
            value={formData.notes}
            onChange={e => handleInputChange('notes', e.target.value)}
            rows="2"
            className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            placeholder="Add any notes here"
          />
        </div>

        {/* Status and Sample Collection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Status
            </label>
            <select
              value={formData.status}
              onChange={e => handleInputChange('status', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            >
              <option value="Normal">Normal</option>
              <option value="Abnormal">Abnormal</option>
              <option value="Critical">Critical</option>
            </select>
          </div>
          <div className="pt-6">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={formData.sampleCollectedAtLab}
                onChange={e => handleInputChange('sampleCollectedAtLab', e.target.checked)}
                className="mr-2"
              />
              Sample Collected at Lab
            </label>
          </div>
        </div>
      </div>
    </AddModal>
  );
};

const XRayPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingXRay, setEditingXRay] = useState(null);
  const [xrayData, setXRayData] = useState([
    {
      id: 1,
      refNo: '25260000198',
      reportDate: '2023-10-26',
      testDate: '2023-10-26',
      patientName: 'MRINAL KANTI GHOSH',
      age: '65 YEARS',
      refDoctor: 'DR AMIT SEN',
      examType: 'X-RAY CHEST A-P VIEW',
      bodyPart: 'CHEST',
      clinicalHistory: 'Cough and fever for 3 days',
      description: 'BOTH DOMES OF DIAPHRAGM ARE NORMAL IN POSITION AND CONTOUR. LUNG FIELDS ARE CLEAR. NORMAL STUDY.',
      radiologist: 'DR. S.K. GHOSH',
      notes: 'Patient advised to take rest',
      status: 'Normal',
      sampleCollectedAtLab: true
    }
  ]);

  const openAddModal = () => {
    setEditingXRay(null);
    setIsModalOpen(true);
  };

  const openEditModal = (xray) => {
    setEditingXRay(xray);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingXRay(null);
  };

  const handleSubmit = (formData) => {
    if (editingXRay) {
      // Update existing record
      setXRayData(prev => prev.map(xray => 
        xray.id === editingXRay.id ? { ...formData, id: editingXRay.id } : xray
      ));
      toast.success('X-Ray report updated successfully!');
    } else {
      // Add new record
      const newId = Math.max(...xrayData.map(x => x.id), 0) + 1;
      setXRayData(prev => [...prev, { ...formData, id: newId }]);
      toast.success('X-Ray report added successfully!');
    }
    closeModal();
  };

  const columns = [
    { key: 'refNo', label: 'Ref No.' },
    { key: 'reportDate', label: 'Report Date' },
    { key: 'testDate', label: 'Test Date' },
    { key: 'patientName', label: 'Patient Name' },
    { key: 'age', label: 'Age' },
    { key: 'refDoctor', label: 'Ref. Doctor' },
    { key: 'examType', label: 'Exam Type' },
    { key: 'status', label: 'Status' },
    { key: 'actions', label: 'Actions' }
  ];

  const actions = (xray) => (
    <div className="flex space-x-2">
      <button
        onClick={() => openEditModal(xray)}
        className="text-blue-500 hover:text-blue-700"
      >
        Edit
      </button>
      <button
        onClick={() => {
          setXRayData(prev => prev.filter(item => item.id !== xray.id));
          toast.success('X-Ray report deleted successfully!');
        }}
        className="text-red-500 hover:text-red-700"
      >
        Delete
      </button>
    </div>
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">X-Ray Examinations</h1>
        <Button onClick={openAddModal}>Add New X-Ray Report</Button>
      </div>

      <Table
        data={xrayData}
        columns={columns}
        actions={actions}
      />

      <AddXRayExaminationModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handleSubmit}
        initialData={editingXRay}
      />
    </div>
  );
};

export default XRayPage;