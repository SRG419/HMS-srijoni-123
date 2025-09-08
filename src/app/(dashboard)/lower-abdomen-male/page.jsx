 'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';

const AddLowerAbdomenMaleModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    idNo: '',
    deliveryDate: '',
    collectionDate: '',
    client: '',
    againstBillNo: '',
    delivered: '',
    age: '',
    doctor: '',
    // Kidneys measurements
    kidneyRkL: '',
    kidneyRkH: '',
    kidneyLkL: '',
    kidneyLkH: '',
    // Ureters
    ureters: '',
    // Urinary Bladder
    urinaryBladder: '',
    // Prostate measurements
    prostateRoL: '',
    prostateRoH: '',
    prostateLoL: '',
    prostateLoH: '',
    prostateWidth: '',
    prostateLength: '',
    // Impression
    impression: '',
    // Additional notes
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
      title={initialData ? 'Edit Lower Abdomen Male Report' : 'Add New Lower Abdomen Male Report'}
    >
      <div className="space-y-4 max-h-[70vh] overflow-y-auto p-1">
        {/* Patient and Report Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              I.D. No.
            </label>
            <input
              type="text"
              value={formData.idNo}
              onChange={e => handleInputChange('idNo', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Enter ID Number"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Delivery Date
            </label>
            <input
              type="date"
              value={formData.deliveryDate}
              onChange={e => handleInputChange('deliveryDate', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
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
              Client
            </label>
            <input
              type="text"
              value={formData.client}
              onChange={e => handleInputChange('client', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Patient Name"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Against Bill No.
            </label>
            <input
              type="text"
              value={formData.againstBillNo}
              onChange={e => handleInputChange('againstBillNo', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Bill Number"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Delivered
            </label>
            <input
              type="text"
              value={formData.delivered}
              onChange={e => handleInputChange('delivered', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Delivered To"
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
              placeholder="Age"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Doctor
            </label>
            <input
              type="text"
              value={formData.doctor}
              onChange={e => handleInputChange('doctor', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Doctor Name"
            />
          </div>
        </div>

        {/* Kidneys Measurements */}
        <div className="border-t pt-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">KIDNEYS</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                RK (L) cm
              </label>
              <input
                type="text"
                value={formData.kidneyRkL}
                onChange={e => handleInputChange('kidneyRkL', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Length"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                RK (H) cm
              </label>
              <input
                type="text"
                value={formData.kidneyRkH}
                onChange={e => handleInputChange('kidneyRkH', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Height"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                LK (L) cm
              </label>
              <input
                type="text"
                value={formData.kidneyLkL}
                onChange={e => handleInputChange('kidneyLkL', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Length"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                LK (H) cm
              </label>
              <input
                type="text"
                value={formData.kidneyLkH}
                onChange={e => handleInputChange('kidneyLkH', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Height"
              />
            </div>
          </div>
        </div>

        {/* Ureters */}
        <div className="border-t pt-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">URETERS</h3>
          <div>
            <textarea
              value={formData.ureters}
              onChange={e => handleInputChange('ureters', e.target.value)}
              rows="3"
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Ureters examination findings..."
            />
          </div>
        </div>

        {/* Urinary Bladder */}
        <div className="border-t pt-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">URINARY BLADDER</h3>
          <div>
            <textarea
              value={formData.urinaryBladder}
              onChange={e => handleInputChange('urinaryBladder', e.target.value)}
              rows="3"
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Urinary bladder examination findings..."
            />
          </div>
        </div>

        {/* Prostate Measurements */}
        <div className="border-t pt-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">PROSTATE</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                RO (L) cm
              </label>
              <input
                type="text"
                value={formData.prostateRoL}
                onChange={e => handleInputChange('prostateRoL', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Length"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                RO (H) cm
              </label>
              <input
                type="text"
                value={formData.prostateRoH}
                onChange={e => handleInputChange('prostateRoH', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Height"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Width cm
              </label>
              <input
                type="text"
                value={formData.prostateWidth}
                onChange={e => handleInputChange('prostateWidth', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Width"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                LO (L) cm
              </label>
              <input
                type="text"
                value={formData.prostateLoL}
                onChange={e => handleInputChange('prostateLoL', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Length"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                LO (H) cm
              </label>
              <input
                type="text"
                value={formData.prostateLoH}
                onChange={e => handleInputChange('prostateLoH', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Height"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Length cm
              </label>
              <input
                type="text"
                value={formData.prostateLength}
                onChange={e => handleInputChange('prostateLength', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Length"
              />
            </div>
          </div>
        </div>

        {/* Impression */}
        <div className="border-t pt-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">IMPRESSION</h3>
          <div>
            <textarea
              value={formData.impression}
              onChange={e => handleInputChange('impression', e.target.value)}
              rows="4"
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Clinical impression and findings..."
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
            placeholder="Any additional notes or observations..."
          />
        </div>
      </div>
    </AddModal>
  );
};

export default function LowerAbdomenMalePage() {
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
    toast.success('Lower Abdomen Male report saved successfully!');
    setIsModalOpen(false);
  };

  const handleDelete = (idNo) => {
    if (window.confirm('Are you sure you want to delete this Lower Abdomen Male report?')) {
      console.log('Deleting report:', idNo);
      toast.success('Lower Abdomen Male report deleted successfully!');
    }
  };

  const tableData = [
    {
      id: 1,
      idNo: 'LAM001',
      deliveryDate: '26/08/2025',
      client: 'JOHN SMITH',
      age: '45',
      doctor: 'DR. ANDERSON',
      kidneyStatus: 'Normal',
      prostateStatus: 'Enlarged',
      status: 'Completed'
    },
    {
      id: 2,
      idNo: 'LAM002',
      deliveryDate: '25/08/2025',
      client: 'MICHAEL BROWN',
      age: '52',
      doctor: 'DR. WILSON',
      kidneyStatus: 'Normal',
      prostateStatus: 'Normal',
      status: 'Completed'
    },
    {
      id: 3,
      idNo: 'LAM003',
      deliveryDate: '24/08/2025',
      client: 'DAVID JONES',
      age: '38',
      doctor: 'DR. TAYLOR',
      kidneyStatus: 'Mild Changes',
      prostateStatus: 'Normal',
      status: 'Pending'
    }
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
          Lower Abdomen Male Reports
        </h1>
        <Button onClick={handleAddClick}>
          Add Lower Abdomen Male Report
        </Button>
      </div>

      <AddLowerAbdomenMaleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingData}
      />

      <Table
        columns={[
          { key: 'idNo', label: 'I.D. No.' },
          { key: 'deliveryDate', label: 'Delivery Date' },
          { key: 'client', label: 'Client' },
          { key: 'age', label: 'Age' },
          { key: 'doctor', label: 'Doctor' },
          { key: 'kidneyStatus', label: 'Kidney Status' },
          { key: 'prostateStatus', label: 'Prostate Status' },
          { key: 'status', label: 'Status' },
          { 
            key: 'actions', 
            label: 'Actions', 
            sortable: false,
            render: (row) => (
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEditClick({
                    idNo: row.idNo,
                    deliveryDate: row.deliveryDate === '26/08/2025' ? '2025-08-26' : '2025-08-25',
                    collectionDate: '2025-08-24',
                    client: row.client,
                    againstBillNo: 'BILL-001',
                    delivered: 'Patient',
                    age: row.age,
                    doctor: row.doctor,
                    kidneyRkL: '10.2',
                    kidneyRkH: '5.1',
                    kidneyLkL: '10.0',
                    kidneyLkH: '5.0',
                    ureters: 'Both ureters appear normal in caliber and course.',
                    urinaryBladder: 'Urinary bladder shows normal wall thickness and contour.',
                    prostateRoL: '4.5',
                    prostateRoH: '3.2',
                    prostateLoL: '4.3',
                    prostateLoH: '3.1',
                    prostateWidth: '4.0',
                    prostateLength: '4.4',
                    impression: 'Normal study of lower abdomen.',
                    notes: 'Follow-up recommended if symptoms persist.'
                  })}
                  className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(row.idNo)}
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