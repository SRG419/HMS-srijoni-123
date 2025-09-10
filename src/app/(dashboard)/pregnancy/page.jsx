 'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';

const AddPregnancyReportModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData ? {
    labNo: initialData.labNo,
    deliveryDate: initialData.deliveryDate,
    client: initialData.client,
    collectionDate: initialData.collectionDate,
    againstBillNo: initialData.againstBillNo,
    deliveredTo: initialData.deliveredTo,
    refDoctor: initialData.refDoctor,
    head: initialData.head,
    foetalMaturity: initialData.foetalMaturity,
    cardiac: initialData.cardiac,
    cervix: initialData.cervix,
    placenta: initialData.placenta,
    liquor: initialData.liquor,
    congenital: initialData.congenital,
    umbilicalCord: initialData.umbilicalCord,
    impression: initialData.impression,
    doctor: initialData.doctor,
    printHeader: initialData.printHeader,
    reports: initialData.reports
  } : {
    labNo: '',
    deliveryDate: '',
    client: '',
    collectionDate: '',
    againstBillNo: '',
    deliveredTo: '',
    refDoctor: '',
    head: '',
    foetalMaturity: '',
    cardiac: '',
    cervix: '',
    placenta: '',
    liquor: '',
    congenital: '',
    umbilicalCord: '',
    impression: '',
    doctor: '',
    printHeader: '',
    reports: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    onSubmit(formData);
  };

  return (
    <AddModal
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      title={initialData ? 'Edit Pregnancy Report' : 'Add New Pregnancy Report'}
    >
      <div className="space-y-4 max-h-[70vh] overflow-y-auto p-1">
        {/* Top Row - Lab Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Lab No.
            </label>
            <input
              type="text"
              value={formData.labNo}
              onChange={e => handleInputChange('labNo', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Lab Number"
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
              placeholder="Client Name"
            />
          </div>
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
              Delivered To
            </label>
            <input
              type="text"
              value={formData.deliveredTo}
              onChange={e => handleInputChange('deliveredTo', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Patient Name"
            />
          </div>
        </div>

        {/* Third Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Ref. Doctor
            </label>
            <input
              type="text"
              value={formData.refDoctor}
              onChange={e => handleInputChange('refDoctor', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Referring Doctor"
            />
          </div>
        </div>

        {/* Examination Details Section */}
        <div className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-700">
          <h3 className="text-md font-medium text-gray-700 dark:text-gray-300 mb-4">
            Examination Details
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Head
              </label>
              <textarea
                value={formData.head}
                onChange={e => handleInputChange('head', e.target.value)}
                rows="3"
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Head examination details"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Foetal Maturity
              </label>
              <textarea
                value={formData.foetalMaturity}
                onChange={e => handleInputChange('foetalMaturity', e.target.value)}
                rows="3"
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Foetal maturity details"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Cardiac
              </label>
              <textarea
                value={formData.cardiac}
                onChange={e => handleInputChange('cardiac', e.target.value)}
                rows="3"
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Cardiac examination details"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Cervix
              </label>
              <textarea
                value={formData.cervix}
                onChange={e => handleInputChange('cervix', e.target.value)}
                rows="3"
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Cervix examination details"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Placenta
              </label>
              <textarea
                value={formData.placenta}
                onChange={e => handleInputChange('placenta', e.target.value)}
                rows="3"
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Placenta examination details"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Liquor
              </label>
              <textarea
                value={formData.liquor}
                onChange={e => handleInputChange('liquor', e.target.value)}
                rows="3"
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Liquor examination details"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Congenital
              </label>
              <textarea
                value={formData.congenital}
                onChange={e => handleInputChange('congenital', e.target.value)}
                rows="3"
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Congenital examination details"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Umbilical Cord
              </label>
              <textarea
                value={formData.umbilicalCord}
                onChange={e => handleInputChange('umbilicalCord', e.target.value)}
                rows="3"
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Umbilical cord examination details"
              />
            </div>
          </div>
        </div>

        {/* Impression Section */}
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Impression
            </label>
            <textarea
              value={formData.impression}
              onChange={e => handleInputChange('impression', e.target.value)}
              rows="4"
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Clinical impression and findings"
            />
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Print Header
            </label>
            <select
              value={formData.printHeader}
              onChange={e => handleInputChange('printHeader', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            >
              <option value="">Select Option</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Reports
            </label>
            <input
              type="text"
              value={formData.reports}
              onChange={e => handleInputChange('reports', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Report Status"
            />
          </div>
        </div>
      </div>
    </AddModal>
  );
};

export default function PregnancyReportPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingData, setEditingData] = useState(null);
  const [reports, setReports] = useState([
    {
      id: 1,
      labNo: 'PR001',
      deliveryDate: '2025-09-10',
      client: 'ABC Hospital',
      patientName: 'Sarah Johnson',
      doctor: 'Dr. Smith',
      status: 'Completed'
    },
    {
      id: 2,
      labNo: 'PR002',
      deliveryDate: '2025-09-09',
      client: 'XYZ Clinic',
      patientName: 'Maria Garcia',
      doctor: 'Dr. Brown',
      status: 'Pending'
    }
  ]);

  const handleAddClick = () => {
    setEditingData(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (data) => {
    setEditingData(data);
    setIsModalOpen(true);
  };

  const handleSubmit = (data) => {
    if (editingData) {
      // Edit existing report
      setReports(reports.map(report => 
        report.id === editingData.id 
          ? { ...report, ...data }
          : report
      ));
      toast.success('Pregnancy report updated successfully!');
    } else {
      // Add new report
      const newReport = {
        id: reports.length + 1,
        ...data,
        patientName: data.deliveredTo,
        status: 'Completed'
      };
      setReports([...reports, newReport]);
      toast.success('Pregnancy report added successfully!');
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this pregnancy report?')) {
      setReports(reports.filter(report => report.id !== id));
      toast.success('Pregnancy report deleted successfully!');
    }
  };

  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
          Pregnancy Reports
        </h1>
        <Button onClick={handleAddClick}>
          Add Pregnancy Report
        </Button>
      </div>

      <AddPregnancyReportModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingData}
      />

      {/* Reports Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report) => (
          <div
            key={report.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Lab No: {report.labNo}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {report.deliveryDate}
                </p>
              </div>
              <span
                className={`px-2 py-1 text-xs rounded-full ${
                  report.status === 'Completed'
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                }`}
              >
                {report.status}
              </span>
            </div>
            
            <div className="space-y-2 mb-4">
              <p className="text-sm">
                <span className="font-medium text-gray-700 dark:text-gray-300">Patient:</span>{' '}
                <span className="text-gray-600 dark:text-gray-400">{report.patientName}</span>
              </p>
              <p className="text-sm">
                <span className="font-medium text-gray-700 dark:text-gray-300">Client:</span>{' '}
                <span className="text-gray-600 dark:text-gray-400">{report.client}</span>
              </p>
              <p className="text-sm">
                <span className="font-medium text-gray-700 dark:text-gray-300">Doctor:</span>{' '}
                <span className="text-gray-600 dark:text-gray-400">{report.doctor}</span>
              </p>
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={() => handleEditClick(report)}
                className="flex-1 text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(report.id)}
                className="flex-1 text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 text-sm font-medium"
              >
                Delete
              </button>
              <button className="flex-1 text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300 text-sm font-medium">
                Print
              </button>
            </div>
          </div>
        ))}
      </div>

      {reports.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500 dark:text-gray-400">
            <p className="text-lg mb-2">No pregnancy reports found</p>
            <p className="text-sm">Click "Add Pregnancy Report" to create your first report</p>
          </div>
        </div>
      )}
    </div>
  );
}