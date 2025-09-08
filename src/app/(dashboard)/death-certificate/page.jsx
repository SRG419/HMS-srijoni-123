'use client';

import { useState } from 'react';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';
import toast from 'react-hot-toast';

 const AddDeathCertificateModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    certificateNo: '',
    dateOfDeath: '',
    timeOfDeath: '',
    ipdPatient: '',
    opdPatient: '',
    patientType: 'IPD',
    sonDaughterWifeOf: '',
    address: '',
    religion: '',
    statisticalOffice: '',
    sex: 'Male',
    ageYears: '',
    ageMonths: '',
    ageDays: '',
    ageHours: '',
    causeOfDeathA: '',
    causeOfDeathB: '',
    causeOfDeathC: '',
    intervalBetweenOnsetAndDeath: '',
    mannerOfDeath: 'Natural',
    howDidInjuryOccur: '',
    femalePregnancyRelated: 'No',
    delivery: 'No',
    printHeaderNot: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <AddModal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Death Certificate' : 'Add New Death Certificate'}
      onSubmit={handleSubmit}
    >
      <form className="space-y-4 max-h-96 overflow-y-auto">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Certificate No.
            </label>
            <input
              type="text"
              value={formData.certificateNo}
              onChange={e => setFormData({ ...formData, certificateNo: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="DC001"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Date of Death
            </label>
            <input
              type="date"
              value={formData.dateOfDeath}
              onChange={e => setFormData({ ...formData, dateOfDeath: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Time of Death
            </label>
            <input
              type="time"
              value={formData.timeOfDeath}
              onChange={e => setFormData({ ...formData, timeOfDeath: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Patient Type
            </label>
            <select
              value={formData.patientType}
              onChange={e => setFormData({ ...formData, patientType: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            >
              <option value="IPD">IPD</option>
              <option value="OPD">OPD</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              {formData.patientType === 'IPD' ? 'IPD Patient Name' : 'OPD Patient Name'}
            </label>
            <input
              type="text"
              value={formData.patientType === 'IPD' ? formData.ipdPatient : formData.opdPatient}
              onChange={e => setFormData({ 
                ...formData, 
                [formData.patientType === 'IPD' ? 'ipdPatient' : 'opdPatient']: e.target.value 
              })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Patient Name"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              S/O, D/O, W/O
            </label>
            <input
              type="text"
              value={formData.sonDaughterWifeOf}
              onChange={e => setFormData({ ...formData, sonDaughterWifeOf: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Relation name"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Religion
            </label>
            <input
              type="text"
              value={formData.religion}
              onChange={e => setFormData({ ...formData, religion: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Religion"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Sex
            </label>
            <select
              value={formData.sex}
              onChange={e => setFormData({ ...formData, sex: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Address
          </label>
          <textarea
            value={formData.address}
            onChange={e => setFormData({ ...formData, address: e.target.value })}
            rows="2"
            className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            placeholder="Full address"
          />
        </div>

        <div className="grid grid-cols-4 gap-2">
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
              Age (Years)
            </label>
            <input
              type="number"
              value={formData.ageYears}
              onChange={e => setFormData({ ...formData, ageYears: e.target.value })}
              className="w-full px-2 py-1 border border-gray-300 dark:border-gray-700 rounded text-sm dark:bg-gray-800"
              placeholder="Years"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
              Age (Months)
            </label>
            <input
              type="number"
              value={formData.ageMonths}
              onChange={e => setFormData({ ...formData, ageMonths: e.target.value })}
              className="w-full px-2 py-1 border border-gray-300 dark:border-gray-700 rounded text-sm dark:bg-gray-800"
              placeholder="Months"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
              Age (Days)
            </label>
            <input
              type="number"
              value={formData.ageDays}
              onChange={e => setFormData({ ...formData, ageDays: e.target.value })}
              className="w-full px-2 py-1 border border-gray-300 dark:border-gray-700 rounded text-sm dark:bg-gray-800"
              placeholder="Days"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
              Age (Hours)
            </label>
            <input
              type="number"
              value={formData.ageHours}
              onChange={e => setFormData({ ...formData, ageHours: e.target.value })}
              className="w-full px-2 py-1 border border-gray-300 dark:border-gray-700 rounded text-sm dark:bg-gray-800"
              placeholder="Hours"
            />
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">Cause of Death</h3>
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">a)</label>
            <input
              type="text"
              value={formData.causeOfDeathA}
              onChange={e => setFormData({ ...formData, causeOfDeathA: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-800"
              placeholder="Primary cause"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">b)</label>
            <input
              type="text"
              value={formData.causeOfDeathB}
              onChange={e => setFormData({ ...formData, causeOfDeathB: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-800"
              placeholder="Secondary cause"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">c)</label>
            <input
              type="text"
              value={formData.causeOfDeathC}
              onChange={e => setFormData({ ...formData, causeOfDeathC: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-800"
              placeholder="Tertiary cause"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Manner of Death
          </label>
          <div className="flex flex-wrap gap-4 mt-1">
            <label className="flex items-center">
              <input
                type="radio"
                name="mannerOfDeath"
                value="Natural"
                checked={formData.mannerOfDeath === 'Natural'}
                onChange={e => setFormData({ ...formData, mannerOfDeath: e.target.value })}
                className="mr-2"
              />
              Natural
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="mannerOfDeath"
                value="Accident"
                checked={formData.mannerOfDeath === 'Accident'}
                onChange={e => setFormData({ ...formData, mannerOfDeath: e.target.value })}
                className="mr-2"
              />
              Accident
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="mannerOfDeath"
                value="Suicide"
                checked={formData.mannerOfDeath === 'Suicide'}
                onChange={e => setFormData({ ...formData, mannerOfDeath: e.target.value })}
                className="mr-2"
              />
              Suicide
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="mannerOfDeath"
                value="Homicide"
                checked={formData.mannerOfDeath === 'Homicide'}
                onChange={e => setFormData({ ...formData, mannerOfDeath: e.target.value })}
                className="mr-2"
              />
              Homicide
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="mannerOfDeath"
                value="Pending Investigation"
                checked={formData.mannerOfDeath === 'Pending Investigation'}
                onChange={e => setFormData({ ...formData, mannerOfDeath: e.target.value })}
                className="mr-2"
              />
              Pending Investigation
            </label>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Interval between onset & death (approx)
            </label>
            <textarea
              value={formData.intervalBetweenOnsetAndDeath}
              onChange={e => setFormData({ ...formData, intervalBetweenOnsetAndDeath: e.target.value })}
              rows="2"
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Approximate time period"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              How did the injury occur?
            </label>
            <textarea
              value={formData.howDidInjuryOccur}
              onChange={e => setFormData({ ...formData, howDidInjuryOccur: e.target.value })}
              rows="2"
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Description of injury"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              For use of Statistical Office
            </label>
            <input
              type="text"
              value={formData.statisticalOffice}
              onChange={e => setFormData({ ...formData, statisticalOffice: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Statistical office number"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Pregnancy Related?
            </label>
            <div className="flex gap-4 mt-1">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="femalePregnancyRelated"
                  value="Yes"
                  checked={formData.femalePregnancyRelated === 'Yes'}
                  onChange={e => setFormData({ ...formData, femalePregnancyRelated: e.target.value })}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="femalePregnancyRelated"
                  value="No"
                  checked={formData.femalePregnancyRelated === 'No'}
                  onChange={e => setFormData({ ...formData, femalePregnancyRelated: e.target.value })}
                  className="mr-2"
                />
                No
              </label>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Delivery?
          </label>
          <div className="flex gap-4 mt-1">
            <label className="flex items-center">
              <input
                type="radio"
                name="delivery"
                value="Yes"
                checked={formData.delivery === 'Yes'}
                onChange={e => setFormData({ ...formData, delivery: e.target.value })}
                className="mr-2"
              />
              Yes
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="delivery"
                value="No"
                checked={formData.delivery === 'No'}
                onChange={e => setFormData({ ...formData, delivery: e.target.value })}
                className="mr-2"
              />
              No
            </label>
          </div>
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            name="printHeaderNot"
            checked={formData.printHeaderNot}
            onChange={e => setFormData({ ...formData, printHeaderNot: e.target.checked })}
            className="mr-2"
          />
          <label className="text-sm text-gray-700 dark:text-gray-300">Print Header / Not</label>
        </div>
      </form>
    </AddModal>
  );
};

export default function DeathCertificatePage() {
  const [deathCertificates, setDeathCertificates] = useState([
    {
      id: 'DC001',
      certificateNo: 'DC001',
      dateOfDeath: '2023-08-15',
      timeOfDeath: '14:30',
      patientName: 'Robert Johnson',
      patientType: 'IPD',
      sonDaughterWifeOf: 'S/O Michael Johnson',
      sex: 'Male',
      ageYears: '65',
      religion: 'Christian',
      causeOfDeathA: 'Cardiac Arrest',
      mannerOfDeath: 'Natural'
    },
    {
      id: 'DC002',
      certificateNo: 'DC002',
      dateOfDeath: '2023-08-20',
      timeOfDeath: '09:15',
      patientName: 'Mary Williams',
      patientType: 'OPD',
      sonDaughterWifeOf: 'W/O John Williams',
      sex: 'Female',
      ageYears: '78',
      religion: 'Hindu',
      causeOfDeathA: 'Respiratory Failure',
      mannerOfDeath: 'Natural'
    }
  ]);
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

  const handleDelete = (certificate) => {
    if (confirm('Are you sure you want to delete this death certificate?')) {
      setDeathCertificates(deathCertificates.filter(cert => cert.id !== certificate.id));
      toast.success('Death certificate deleted successfully');
    }
  };

  const handleSubmit = (formData) => {
    if (editingData) {
      // Update existing certificate
      setDeathCertificates(deathCertificates.map(cert =>
        cert.id === editingData.id
          ? { ...cert, ...formData }
          : cert
      ));
      toast.success('Death certificate updated successfully');
    } else {
      // Add new certificate
      const newCertificate = {
        id: `DC${(deathCertificates.length + 1).toString().padStart(3, '0')}`,
        ...formData,
        patientName: formData.patientType === 'IPD' ? formData.ipdPatient : formData.opdPatient
      };
      setDeathCertificates([...deathCertificates, newCertificate]);
      toast.success('Death certificate added successfully');
    }
    setIsModalOpen(false);
    setEditingData(null);
  };

  const columns = [
    { key: 'certificateNo', label: 'Certificate No.' },
    { key: 'dateOfDeath', label: 'Date of Death' },
    { key: 'timeOfDeath', label: 'Time of Death' },
    { key: 'patientName', label: 'Patient Name' },
    { key: 'patientType', label: 'Patient Type' },
    { key: 'sex', label: 'Sex' },
    { key: 'ageYears', label: 'Age (Years)' },
    { key: 'causeOfDeathA', label: 'Primary Cause' },
    { key: 'mannerOfDeath', label: 'Manner of Death' }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Death Certificate
        </h1>
        <Button onClick={handleAddClick}>
          Add Death Certificate
        </Button>
      </div>

      <Table
        columns={columns}
        data={deathCertificates}
        onEdit={handleEditClick}
        onDelete={handleDelete}
      />

      <AddDeathCertificateModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingData}
      />
    </div>
  );
}
