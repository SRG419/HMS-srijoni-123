'use client';

import { useState } from 'react';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';
import toast from 'react-hot-toast';
import { appointments as initialAppointments } from '@/lib/appointments';
import { patients } from '@/lib/patients';
import { doctors } from '@/lib/doctors';

const AddAppointmentModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    patientId: '',
    doctorId: '',
    date: '',
    status: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedPatient = patients.find(p => p.id === formData.patientId);
    const selectedDoctor = doctors.find(d => d.id === formData.doctorId);
    
    onSubmit({
      ...formData,
      patientName: selectedPatient?.name,
      doctorName: selectedDoctor?.name
    });
  };

  return (
    <AddModal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Appointment' : 'Add New Appointment'}
      onSubmit={handleSubmit}
    >
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Patient
          </label>
          <select
            value={formData.patientId}
            onChange={e => setFormData({ ...formData, patientId: e.target.value })}
            className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            required
          >
            <option value="">Select patient</option>
            {patients.map(patient => (
              <option key={patient.id} value={patient.id}>
                {patient.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Doctor
          </label>
          <select
            value={formData.doctorId}
            onChange={e => setFormData({ ...formData, doctorId: e.target.value })}
            className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            required
          >
            <option value="">Select doctor</option>
            {doctors.map(doctor => (
              <option key={doctor.id} value={doctor.id}>
                {doctor.name} - {doctor.specialty}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Date & Time
          </label>
          <input
            type="datetime-local"
            value={formData.date}
            onChange={e => setFormData({ ...formData, date: e.target.value })}
            className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Status
          </label>
          <select
            value={formData.status}
            onChange={e => setFormData({ ...formData, status: e.target.value })}
            className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            required
          >
            <option value="">Select status</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </form>
    </AddModal>
  );
};

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState(null);

  const handleSubmit = (formData) => {
    if (editingAppointment) {
      // Update existing appointment
      setAppointments(appointments.map(a => 
        a.id === editingAppointment.id 
          ? { ...a, ...formData }
          : a
      ));
      toast.success('Appointment updated successfully');
    } else {
      // Add new appointment
      const newAppointment = {
        id: `A${(appointments.length + 1).toString().padStart(3, '0')}`,
        ...formData
      };
      setAppointments([...appointments, newAppointment]);
      toast.success('Appointment added successfully');
    }
    handleCloseModal();
  };

  const handleEdit = (appointment) => {
    setEditingAppointment(appointment);
    setIsModalOpen(true);
  };

  const handleDelete = (appointment) => {
    if (confirm('Are you sure you want to delete this appointment?')) {
      setAppointments(appointments.filter(a => a.id !== appointment.id));
      toast.success('Appointment deleted successfully');
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingAppointment(null);
  };

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'patientName', label: 'Patient' },
    { key: 'doctorName', label: 'Doctor' },
    { 
      key: 'date', 
      label: 'Date & Time',
      render: (row) => new Date(row.date).toLocaleString()
    },
    { 
      key: 'status', 
      label: 'Status',
      render: (row) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium
          ${row.status === 'Completed' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
            row.status === 'Cancelled' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
            'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'}`
        }>
          {row.status}
        </span>
      )
    }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Appointments
        </h1>
        <Button onClick={() => setIsModalOpen(true)}>
          Add Appointment
        </Button>
      </div>

      <Table
        columns={columns}
        data={appointments}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <AddAppointmentModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        initialData={editingAppointment}
      />
    </div>
  );
}
