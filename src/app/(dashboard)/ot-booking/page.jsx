 'use client';

import { useState } from 'react';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';
import toast from 'react-hot-toast';

// Initial OT Booking data (you can replace this with your actual initial data)
const initialOTBookings = [
  {
    id: 'OT001',
    patientName: 'John Doe',
    surgeonName: 'Dr. Smith',
    procedureName: 'Appendectomy',
    otNumber: 'OT-2',
    bookingDate: '2023-12-15',
    startTime: '10:00 AM',
    endTime: '12:00 PM',
    status: 'Scheduled',
    urgency: 'Elective',
    additionalNotes: ''
  }
];

const AddOTBookingModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    patientName: '',
    surgeonName: '',
    procedureName: '',
    otNumber: '',
    bookingDate: '',
    startTime: '',
    endTime: '',
    status: '',
    urgency: '',
    additionalNotes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <AddModal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit OT Booking' : 'Add New OT Booking'}
      onSubmit={handleSubmit}
    >
      <form className="space-y-4 max-h-96 overflow-y-auto">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">OT Booking Information</h2>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Patient Name
            </label>
            <input
              type="text"
              value={formData.patientName}
              onChange={e => setFormData({ ...formData, patientName: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Surgeon Name
            </label>
            <input
              type="text"
              value={formData.surgeonName}
              onChange={e => setFormData({ ...formData, surgeonName: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Procedure Name
            </label>
            <input
              type="text"
              value={formData.procedureName}
              onChange={e => setFormData({ ...formData, procedureName: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              OT Number
            </label>
            <input
              type="text"
              value={formData.otNumber}
              onChange={e => setFormData({ ...formData, otNumber: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Booking Date
            </label>
            <input
              type="date"
              value={formData.bookingDate}
              onChange={e => setFormData({ ...formData, bookingDate: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Start Time
            </label>
            <input
              type="time"
              value={formData.startTime}
              onChange={e => setFormData({ ...formData, startTime: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              End Time
            </label>
            <input
              type="time"
              value={formData.endTime}
              onChange={e => setFormData({ ...formData, endTime: e.target.value })}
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
              <option value="">Select Status</option>
              <option value="Scheduled">Scheduled</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Urgency
            </label>
            <select
              value={formData.urgency}
              onChange={e => setFormData({ ...formData, urgency: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            >
              <option value="">Select Urgency</option>
              <option value="Elective">Elective</option>
              <option value="Urgent">Urgent</option>
              <option value="Emergency">Emergency</option>
            </select>
          </div>
        </div>

        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Additional Notes
          </label>
          <textarea
            value={formData.additionalNotes}
            onChange={e => setFormData({ ...formData, additionalNotes: e.target.value })}
            className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            rows="2"
          />
        </div>
      </form>
    </AddModal>
  );
};

export default function OTBookingPage() {
  const [otBookings, setOTBookings] = useState(initialOTBookings);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBooking, setEditingBooking] = useState(null);

  const handleSubmit = (formData) => {
    if (editingBooking) {
      // Update existing OT booking
      setOTBookings(otBookings.map(booking => 
        booking.id === editingBooking.id 
          ? { ...booking, ...formData }
          : booking
      ));
      toast.success('OT Booking updated successfully');
    } else {
      // Add new OT booking
      const newBooking = {
        id: `OT${(otBookings.length + 1).toString().padStart(3, '0')}`,
        ...formData
      };
      setOTBookings([...otBookings, newBooking]);
      toast.success('OT Booking added successfully');
    }
    handleCloseModal();
  };

  const handleEdit = (booking) => {
    setEditingBooking(booking);
    setIsModalOpen(true);
  };

  const handleDelete = (booking) => {
    if (confirm('Are you sure you want to delete this OT booking?')) {
      setOTBookings(otBookings.filter(b => b.id !== booking.id));
      toast.success('OT Booking deleted successfully');
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingBooking(null);
  };

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'patientName', label: 'Patient Name' },
    { key: 'surgeonName', label: 'Surgeon Name' },
    { key: 'procedureName', label: 'Procedure' },
    { key: 'otNumber', label: 'OT Number' },
    { key: 'bookingDate', label: 'Date' },
    { key: 'status', label: 'Status' }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
          OT Bookings
        </h1>
        <Button onClick={() => setIsModalOpen(true)}>
          Add OT Booking
        </Button>
      </div>

      <Table
        columns={columns}
        data={otBookings}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <AddOTBookingModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        initialData={editingBooking}
      />
    </div>
  );
}