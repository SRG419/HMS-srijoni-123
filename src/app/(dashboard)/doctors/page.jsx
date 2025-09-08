'use client';

import { useState } from 'react';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';
import toast from 'react-hot-toast';
import { doctors as initialDoctors } from '@/lib/doctors';

const AddDoctorModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    doctorName: '',
    account: '',
    regNo: '',
    designation: '',
    address: '',
    phone: '',
    mobile: '',
    emailId1: '',
    emailId2: '',
    indoorVisit: '',
    outdoorVisit: '',
    generalCharge: '',
    iccuCharge: '',
    cabinCharge: '',
    hduCharge: '',
    suitCharge: '',
    doctorType: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <AddModal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Doctor' : 'Add New Doctor'}
      onSubmit={handleSubmit}
    >
      <form className="space-y-4 max-h-96 overflow-y-auto">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Doctor Information</h2>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Doctor Name
            </label>
            <input
              type="text"
              value={formData.doctorName}
              onChange={e => setFormData({ ...formData, doctorName: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Account
            </label>
            <input
              type="text"
              value={formData.account}
              onChange={e => setFormData({ ...formData, account: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Registration No.
            </label>
            <input
              type="text"
              value={formData.regNo}
              onChange={e => setFormData({ ...formData, regNo: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Designation
            </label>
            <input
              type="text"
              value={formData.designation}
              onChange={e => setFormData({ ...formData, designation: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>

          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Address
            </label>
            <textarea
              value={formData.address}
              onChange={e => setFormData({ ...formData, address: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              rows="2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Phone
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={e => setFormData({ ...formData, phone: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Mobile
            </label>
            <input
              type="tel"
              value={formData.mobile}
              onChange={e => setFormData({ ...formData, mobile: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Email ID (1)
            </label>
            <input
              type="email"
              value={formData.emailId1}
              onChange={e => setFormData({ ...formData, emailId1: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Email ID (2)
            </label>
            <input
              type="email"
              value={formData.emailId2}
              onChange={e => setFormData({ ...formData, emailId2: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Doctor Type
            </label>
            <select
              value={formData.doctorType}
              onChange={e => setFormData({ ...formData, doctorType: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            >
              <option value="">Select Type</option>
              <option value="Doctor">Doctor</option>
              <option value="RMO">RMO</option>
              <option value="Surgeon">Surgeon</option>
              <option value="Anesthetist">Anesthetist</option>
            </select>
          </div>
        </div>

        <h2 className="text-lg font-semibold text-gray-900 dark:text-white pt-4">Visit Schedule</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Indoor Visit
            </label>
            <input
              type="text"
              value={formData.indoorVisit}
              onChange={e => setFormData({ ...formData, indoorVisit: e.target.value })}
              placeholder="e.g., 9:00 AM - 12:00 PM"
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Outdoor Visit
            </label>
            <input
              type="text"
              value={formData.outdoorVisit}
              onChange={e => setFormData({ ...formData, outdoorVisit: e.target.value })}
              placeholder="e.g., 2:00 PM - 5:00 PM"
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
        </div>

        <h2 className="text-lg font-semibold text-gray-900 dark:text-white pt-4">Charges</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              General Charge ($)
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.generalCharge}
              onChange={e => setFormData({ ...formData, generalCharge: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="0.00"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              ICCU Charge ($)
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.iccuCharge}
              onChange={e => setFormData({ ...formData, iccuCharge: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="0.00"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Cabin Charge ($)
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.cabinCharge}
              onChange={e => setFormData({ ...formData, cabinCharge: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="0.00"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              HDU Charge ($)
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.hduCharge}
              onChange={e => setFormData({ ...formData, hduCharge: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="0.00"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Suit Charge ($)
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.suitCharge}
              onChange={e => setFormData({ ...formData, suitCharge: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="0.00"
            />
          </div>
        </div>
      </form>
    </AddModal>
  );
};

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState(initialDoctors);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);

  const handleSubmit = (formData) => {
    if (editingDoctor) {
      // Update existing doctor
      setDoctors(doctors.map(d => 
        d.id === editingDoctor.id 
          ? { ...d, ...formData }
          : d
      ));
      toast.success('Doctor updated successfully');
    } else {
      // Add new doctor
      const newDoctor = {
        id: `D${(doctors.length + 1).toString().padStart(3, '0')}`,
        ...formData
      };
      setDoctors([...doctors, newDoctor]);
      toast.success('Doctor added successfully');
    }
    handleCloseModal();
  };

  const handleEdit = (doctor) => {
    setEditingDoctor(doctor);
    setIsModalOpen(true);
  };

  const handleDelete = (doctor) => {
    if (confirm('Are you sure you want to delete this doctor?')) {
      setDoctors(doctors.filter(d => d.id !== doctor.id));
      toast.success('Doctor deleted successfully');
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingDoctor(null);
  };

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'doctorName', label: 'Doctor Name' },
    { key: 'regNo', label: 'Reg. No.' },
    { key: 'designation', label: 'Designation' },
    { key: 'doctorType', label: 'Type' },
    { key: 'mobile', label: 'Mobile' },
    { key: 'generalCharge', label: 'General Charge' }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Doctors
        </h1>
        <Button onClick={() => setIsModalOpen(true)}>
          Add Doctor
        </Button>
      </div>

      <Table
        columns={columns}
        data={doctors}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <AddDoctorModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        initialData={editingDoctor}
      />
    </div>
  );
}