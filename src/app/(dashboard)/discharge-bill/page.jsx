'use client';

import React, { useState } from 'react';
import toast from 'react-hot-toast';
import Button from '@/components/Button';
import Table from '@/components/Table';
import AddModal from '@/components/AddModal';

// Mock components - replace with your actual imports
const MockAddModal = ({ isOpen, onClose, title, children, onSubmit }) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            ×
          </button>
        </div>
        {children}
        <div className="flex justify-end space-x-4 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-600 rounded hover:bg-gray-300 dark:hover:bg-gray-500"
          >
            Cancel
          </button>
          <button
            onClick={onSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

const MockButton = ({ onClick, children, className = '' }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 ${className}`}
  >
    {children}
  </button>
);

const MockTable = ({ columns, data }) => (
  <div className="overflow-x-auto">
    <table className="min-w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
      <thead className="bg-gray-50 dark:bg-gray-700">
        <tr>
          {columns.map((column) => (
            <th
              key={column.key}
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
            >
              {column.label}
            </th>
          ))}
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
            Actions
          </th>
        </tr>
      </thead>
      <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
        {data.map((row, index) => (
          <tr key={index}>
            {columns.map((column) => (
              <td
                key={column.key}
                className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100"
              >
                {row[column.key]}
              </td>
            ))}
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
              {row.actions}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const AddDischargeBillModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    billNo: '',
    date: '',
    patientName: '',
    admissionFormNo: '',
    fromDate: '',
    toDate: '',
    bedNo: '',
    address: '',
    
    // Billing items
    bedCharges: '',
    bedDays: '',
    bedRate: '',
    
    otCharges: '',
    otUnits: '',
    otRate: '',
    
    surgeonName: '',
    surgeonCharges: '',
    
    paediatricianName: '',
    paediatricianCharges: '',
    
    diathermyCharges: '',
    dressingCharges: '',
    otConsumables: '',
    
    // Summary
    grossAmount: '',
    serviceCharge: '',
    totalBillAmount: '',
    discount: '',
    netAmount: '',
    paidByPatient: '',
    dueAmount: '',
    
    // Additional fields
    insuranceCompany: '',
    tpaCompanyName: '',
    tpaBillNo: '',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <AddModal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Discharge Bill' : 'Add New Discharge Bill'}
      onSubmit={handleSubmit}
    >
      <form className="space-y-6 max-h-[70vh] overflow-y-auto">
        {/* Patient Information */}
        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Patient Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Bill No.
              </label>
              <input
                type="text"
                value={formData.billNo}
                onChange={e => handleInputChange('billNo', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="2526/SHH/00706"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Date
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={e => handleInputChange('date', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Patient Name
              </label>
              <input
                type="text"
                value={formData.patientName}
                onChange={e => handleInputChange('patientName', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="SABITRI MAHAKUL"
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
                onChange={e => handleInputChange('admissionFormNo', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="2526/SHH/00717"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                From Date
              </label>
              <input
                type="date"
                value={formData.fromDate}
                onChange={e => handleInputChange('fromDate', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                To Date
              </label>
              <input
                type="date"
                value={formData.toDate}
                onChange={e => handleInputChange('toDate', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Bed No. with Charge
              </label>
              <input
                type="text"
                value={formData.bedNo}
                onChange={e => handleInputChange('bedNo', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="211A"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Address
            </label>
            <textarea
              value={formData.address}
              onChange={e => handleInputChange('address', e.target.value)}
              rows="2"
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Patient address..."
            />
          </div>
        </div>

        {/* Billing Details */}
        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Billing Details</h3>
          
          {/* Bed Charges */}
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Bed Charges (Days)
              </label>
              <input
                type="number"
                value={formData.bedDays}
                onChange={e => handleInputChange('bedDays', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="4"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Bed Rate
              </label>
              <input
                type="number"
                value={formData.bedRate}
                onChange={e => handleInputChange('bedRate', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="1700.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Bed Charges Total
              </label>
              <input
                type="number"
                value={formData.bedCharges}
                onChange={e => handleInputChange('bedCharges', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="6800.00"
              />
            </div>
          </div>

          {/* OT Charges */}
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                OT Units
              </label>
              <input
                type="number"
                value={formData.otUnits}
                onChange={e => handleInputChange('otUnits', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                OT Rate
              </label>
              <input
                type="number"
                value={formData.otRate}
                onChange={e => handleInputChange('otRate', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="2000.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                OT Charges Total
              </label>
              <input
                type="number"
                value={formData.otCharges}
                onChange={e => handleInputChange('otCharges', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="2000.00"
              />
            </div>
          </div>

          {/* Doctor Charges */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Surgeon Name
              </label>
              <input
                type="text"
                value={formData.surgeonName}
                onChange={e => handleInputChange('surgeonName', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="DR. SUMAN MORE"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Surgeon Charges
              </label>
              <input
                type="number"
                value={formData.surgeonCharges}
                onChange={e => handleInputChange('surgeonCharges', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="15000.00"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Paediatrician Name
              </label>
              <input
                type="text"
                value={formData.paediatricianName}
                onChange={e => handleInputChange('paediatricianName', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="DR. NITIN MANGLIK"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Paediatrician Charges
              </label>
              <input
                type="number"
                value={formData.paediatricianCharges}
                onChange={e => handleInputChange('paediatricianCharges', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="7000.00"
              />
            </div>
          </div>

          {/* Other Charges */}
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Diathermy Charges
              </label>
              <input
                type="number"
                value={formData.diathermyCharges}
                onChange={e => handleInputChange('diathermyCharges', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="400.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Dressing Charges
              </label>
              <input
                type="number"
                value={formData.dressingCharges}
                onChange={e => handleInputChange('dressingCharges', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="200.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                OT Consumables
              </label>
              <input
                type="number"
                value={formData.otConsumables}
                onChange={e => handleInputChange('otConsumables', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="200.00"
              />
            </div>
          </div>
        </div>

        {/* Billing Summary */}
        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Billing Summary</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Gross Amount
              </label>
              <input
                type="number"
                value={formData.grossAmount}
                onChange={e => handleInputChange('grossAmount', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="53681.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Service Charge
              </label>
              <input
                type="number"
                value={formData.serviceCharge}
                onChange={e => handleInputChange('serviceCharge', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="1320.00"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Total Bill Amount
              </label>
              <input
                type="number"
                value={formData.totalBillAmount}
                onChange={e => handleInputChange('totalBillAmount', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="55001.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Discount
              </label>
              <input
                type="number"
                value={formData.discount}
                onChange={e => handleInputChange('discount', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="1.00"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Net Amount
              </label>
              <input
                type="number"
                value={formData.netAmount}
                onChange={e => handleInputChange('netAmount', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800 text-red-600 font-semibold"
                placeholder="55000.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Paid by Patient
              </label>
              <input
                type="number"
                value={formData.paidByPatient}
                onChange={e => handleInputChange('paidByPatient', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="55000.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Due Amount
              </label>
              <input
                type="number"
                value={formData.dueAmount}
                onChange={e => handleInputChange('dueAmount', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="0.00"
              />
            </div>
          </div>
        </div>

        {/* Insurance Information */}
        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Insurance Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Insurance Company
              </label>
              <input
                type="text"
                value={formData.insuranceCompany}
                onChange={e => handleInputChange('insuranceCompany', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Insurance company name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                TPA Company Name
              </label>
              <input
                type="text"
                value={formData.tpaCompanyName}
                onChange={e => handleInputChange('tpaCompanyName', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="TPA company name"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                TPA Bill No.
              </label>
              <input
                type="text"
                value={formData.tpaBillNo}
                onChange={e => handleInputChange('tpaBillNo', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="TPA bill number"
              />
            </div>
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
            rows="3"
            className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            placeholder="Additional notes..."
          />
        </div>
      </form>
    </AddModal>
  );
};

export default function DischargeBillPage() {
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
    // Replace with your actual toast implementation
    toast.success('Discharge bill saved successfully!');
    setIsModalOpen(false);
  };

  const handleDelete = (billNo) => {
    if (window.confirm('Are you sure you want to delete this discharge bill?')) {
      console.log('Deleting bill:', billNo);
      toast.success('Discharge bill deleted successfully!');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Discharge Bill
        </h1>
        <Button onClick={handleAddClick}>
          Add Discharge Bill
        </Button>
      </div>

      <AddDischargeBillModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingData}
      />

      <Table
        columns={[
          { key: 'billNo', label: 'Bill No.' },
          { key: 'date', label: 'Date' },
          { key: 'patientName', label: 'Patient Name' },
          { key: 'admissionFormNo', label: 'Admission Form No.' },
          { key: 'netAmount', label: 'Net Amount' },
          { key: 'status', label: 'Status' }
        ]}
        data={[
          {
            billNo: '2526/SHH/00706',
            date: '11/08/2025',
            patientName: 'SABITRI MAHAKUL',
            admissionFormNo: '2526/SHH/00717',
            netAmount: '₹55,000.00',
            status: 'Paid',
            actions: (
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEditClick({
                    billNo: '2526/SHH/00706',
                    date: '2025-08-11',
                    patientName: 'SABITRI MAHAKUL',
                    admissionFormNo: '2526/SHH/00717',
                    fromDate: '2025-08-07',
                    toDate: '2025-08-11',
                    bedNo: '211A',
                    bedDays: '4',
                    bedRate: '1700.00',
                    bedCharges: '6800.00',
                    otUnits: '1',
                    otRate: '2000.00',
                    otCharges: '2000.00',
                    surgeonName: 'DR. SUMAN MORE',
                    surgeonCharges: '15000.00',
                    paediatricianName: 'DR. NITIN MANGLIK',
                    paediatricianCharges: '7000.00',
                    diathermyCharges: '400.00',
                    dressingCharges: '200.00',
                    otConsumables: '200.00',
                    grossAmount: '53681.00',
                    serviceCharge: '1320.00',
                    totalBillAmount: '55001.00',
                    discount: '1.00',
                    netAmount: '55000.00',
                    paidByPatient: '55000.00',
                    dueAmount: '0.00'
                  })}
                  className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete('2526/SHH/00706')}
                  className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                >
                  Delete
                </button>
                <button className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300">
                  Print
                </button>
              </div>
            )
          },
          {
            billNo: '2525/SHH/00705',
            date: '10/08/2025',
            patientName: 'RAHUL KUMAR',
            admissionFormNo: '2525/SHH/00716',
            netAmount: '₹32,500.00',
            status: 'Pending',
            actions: (
              <div className="flex space-x-2">
                <button className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300">
                  Edit
                </button>
                <button className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">
                  Delete
                </button>
                <button className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300">
                  Print
                </button>
              </div>
            )
          },
          {
            billNo: '2524/SHH/00704',
            date: '09/08/2025',
            patientName: 'PRIYA SINGH',
            admissionFormNo: '2524/SHH/00715',
            netAmount: '₹18,750.00',
            status: 'Paid',
            actions: (
              <div className="flex space-x-2">
                <button className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300">
                  Edit
                </button>
                <button className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">
                  Delete
                </button>
                <button className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300">
                  Print
                </button>
              </div>
            )
          }
        ]}
      />
    </div>
  );
}