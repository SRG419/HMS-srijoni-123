'use client';

import { useState } from 'react';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';
import toast from 'react-hot-toast';

const AddBirthCertificateModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    certificateNo: '',
    admissionFormNo: '',
    motherName: '',
    age: '',
    fatherName: '',
    address: '',
    dateOfBirth: '',
    time: '',
    sex: 'Male',
    religion: '',
    birthWeight: '',
    nationality: '',
    deliveryMethod: '',
    dischargeDoctor: '',
    birthPlace: '',
    doctorReport: '',
    releaseDate: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <AddModal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Birth Certificate' : 'Add New Birth Certificate'}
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
              placeholder="2626/B000230"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Admission Form No.
            </label>
            <input
              type="text"
              value={formData.admissionFormNo}
              onChange={e => setFormData({ ...formData, admissionFormNo: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="2626/SHH00586"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Mother Name
            </label>
            <input
              type="text"
              value={formData.motherName}
              onChange={e => setFormData({ ...formData, motherName: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Mother's Age
            </label>
            <input
              type="number"
              value={formData.age}
              onChange={e => setFormData({ ...formData, age: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Father Name
          </label>
          <input
            type="text"
            value={formData.fatherName}
            onChange={e => setFormData({ ...formData, fatherName: e.target.value })}
            className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            required
          />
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
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Date of Birth
            </label>
            <input
              type="date"
              value={formData.dateOfBirth}
              onChange={e => setFormData({ ...formData, dateOfBirth: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Time of Birth
            </label>
            <input
              type="time"
              value={formData.time}
              onChange={e => setFormData({ ...formData, time: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Sex
            </label>
            <select
              value={formData.sex}
              onChange={e => setFormData({ ...formData, sex: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Religion
            </label>
            <input
              type="text"
              value={formData.religion}
              onChange={e => setFormData({ ...formData, religion: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Birth Weight
            </label>
            <input
              type="text"
              value={formData.birthWeight}
              onChange={e => setFormData({ ...formData, birthWeight: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="2.560 KGS"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Nationality
            </label>
            <input
              type="text"
              value={formData.nationality}
              onChange={e => setFormData({ ...formData, nationality: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="INDIAN"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Delivery Method
            </label>
            <select
              value={formData.deliveryMethod}
              onChange={e => setFormData({ ...formData, deliveryMethod: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            >
              <option value="">Select Method</option>
              <option value="LSCS">LSCS</option>
              <option value="Normal">Normal</option>
              <option value="Assisted">Assisted</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Discharge Doctor
            </label>
            <input
              type="text"
              value={formData.dischargeDoctor}
              onChange={e => setFormData({ ...formData, dischargeDoctor: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Birth Place
            </label>
            <select
              value={formData.birthPlace}
              onChange={e => setFormData({ ...formData, birthPlace: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            >
              <option value="">Select Birth Place</option>
              <option value="SRIJONI HEALING HOME PVT LTD">SRIJONI HEALING HOME PVT LTD</option>
              <option value="Home">Home</option>
              <option value="Hospital">Hospital</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Release Date
            </label>
            <input
              type="date"
              value={formData.releaseDate}
              onChange={e => setFormData({ ...formData, releaseDate: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Doctor's Report
          </label>
          <textarea
            value={formData.doctorReport}
            onChange={e => setFormData({ ...formData, doctorReport: e.target.value })}
            rows="3"
            className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            placeholder="Enter doctor's report..."
          />
        </div>
      </form>
    </AddModal>
  );
};

export default function BirthCertificatePage() {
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
    toast.success('Birth certificate saved successfully!');
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Birth Certificate
        </h1>
        <Button onClick={handleAddClick}>
          Add Birth Certificate
        </Button>
      </div>

      <AddBirthCertificateModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingData}
      />

      <Table
        columns={[
          { key: 'date', label: 'Date' },
          { key: 'patient name', label: 'Patient Name' },
          { key: 'formno.', label: 'Form No' },
          { key: 'sex', label: 'Sex' },
          { key: 'dateOfBirth', label: 'Date of Birth' },
          { key: 'Sino.', label: 'SI. No.' }
        ]}
        data={[
          {
            date: '26-08-2023',
            'patient name': 'Ananya Sharma',
            'formno.': '2626/SHH00586',
            sex: 'Female',
            dateOfBirth: '2023-01-15',
            'Sino.': '1',
            actions: (
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEditClick({
                    date: '26-08-2023',
                    'patient name': 'Ananya Sharma',
                    'formno.': '2626/SHH00586',
                    sex: 'Female',
                    dateOfBirth: '2023-01-15',
                    'Sino.': '1'
                  })}
                  className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  Edit
                </button>
                <button className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">
                  Delete
                </button>
              </div>
            )
          }
        ]}
      />
    </div>
  );
}
