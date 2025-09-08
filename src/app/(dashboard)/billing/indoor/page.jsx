'use client';
import React, { useState } from 'react';
import { Search, User, Calendar, FileText, Printer, Edit, Trash2, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

// Button component
const Button = ({ children, onClick, variant = 'primary', className = '', type = 'button', ...props }) => {
  const baseClasses = 'px-4 py-2 rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2';
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
    secondary: 'bg-gray-300 text-gray-700 hover:bg-gray-400 focus:ring-gray-500',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

// Table component
const Table = ({ data, columns }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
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
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
          {data.map((row, index) => (
            <tr key={row.id || index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
              {columns.map((column) => (
                <td
                  key={column.key}
                  className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100"
                >
                  {column.render ? column.render(row[column.key], row) : String(row[column.key] || '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const AddIndoorBillModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    billNo: '',
    date: '',
    reportId: '',
    patientType: '',
    age: '',
    ageUnit: 'Yrs',
    name: '',
    phone: '',
    address: '',
    referredBy: '',
    collectorName: '',
    bedNo: '',
    paymentType: 'Cash',
    cardBlood: false,
    opdNote: false,
    printHeader: false,
    grossAmount: 0,
    svCharge: 0,
    discPercent: 0,
    collectionCharge: 0,
    roundOffFigure: 0,
    netAmount: 0,
    paidAmount: 0,
    dueAmount: 0
  });

  const [tests, setTests] = useState([
    {
      id: 1,
      testName: '',
      reportDate: '',
      qty: 1,
      rate: 0,
      actRate: 0,
      svAmt: 0,
      discAmt: 0,
      amount: 0,
      commPercent: 0,
      commAmt: 0
    }
  ]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTestChange = (testId, field, value) => {
    setTests(prev => prev.map(test => 
      test.id === testId ? { ...test, [field]: value } : test
    ));
  };

  const addNewTest = () => {
    const newTest = {
      id: tests.length + 1,
      testName: '',
      reportDate: '',
      qty: 1,
      rate: 0,
      actRate: 0,
      svAmt: 0,
      discAmt: 0,
      amount: 0,
      commPercent: 0,
      commAmt: 0
    };
    setTests(prev => [...prev, newTest]);
  };

  const removeTest = (testId) => {
    setTests(prev => prev.filter(test => test.id !== testId));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const billData = {
      ...formData,
      tests,
      totalAmount: formData.netAmount,
      patientName: formData.name
    };
    onSubmit(billData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-6xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {initialData ? 'Edit Indoor Bill' : 'Add New Indoor Bill'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Patient and Bill Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Left Side - Bill Info */}
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded">
                <h3 className="font-semibold mb-3 text-center">Bill Data</h3>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Bill No.</label>
                    <input
                      type="text"
                      value={formData.billNo}
                      onChange={(e) => handleInputChange('billNo', e.target.value)}
                      className="w-full p-2 border rounded"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Date</label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      className="w-full p-2 border rounded"
                      required
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">Patient Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">Bed No.</label>
                  <input
                    type="text"
                    value={formData.bedNo}
                    onChange={(e) => handleInputChange('bedNo', e.target.value)}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Patient Type</label>
                  <div className="flex gap-4">
                    {['Male', 'Female', 'Child', 'Baby'].map(type => (
                      <label key={type} className="flex items-center">
                        <input
                          type="radio"
                          name="patientType"
                          value={type}
                          checked={formData.patientType === type}
                          onChange={(e) => handleInputChange('patientType', e.target.value)}
                          className="mr-2"
                        />
                        {type}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Age</label>
                    <input
                      type="number"
                      value={formData.age}
                      onChange={(e) => handleInputChange('age', e.target.value)}
                      className="w-full p-2 border rounded"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Unit</label>
                    <select
                      value={formData.ageUnit}
                      onChange={(e) => handleInputChange('ageUnit', e.target.value)}
                      className="w-full p-2 border rounded"
                    >
                      <option>Yrs</option>
                      <option>Months</option>
                      <option>Days</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Additional Info */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full p-2 border rounded"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Address</label>
                <textarea
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  className="w-full p-2 border rounded"
                  rows="2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Referred By</label>
                <input
                  type="text"
                  value={formData.referredBy}
                  onChange={(e) => handleInputChange('referredBy', e.target.value)}
                  className="w-full p-2 border rounded"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Collector Name</label>
                <input
                  type="text"
                  value={formData.collectorName}
                  onChange={(e) => handleInputChange('collectorName', e.target.value)}
                  className="w-full p-2 border rounded"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Payment Type</label>
                <div className="flex gap-4">
                  {['Cash', 'Credit'].map(type => (
                    <label key={type} className="flex items-center">
                      <input
                        type="radio"
                        name="paymentType"
                        value={type}
                        checked={formData.paymentType === type}
                        onChange={(e) => handleInputChange('paymentType', e.target.value)}
                        className="mr-2"
                      />
                      {type}
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.cardBlood}
                    onChange={(e) => handleInputChange('cardBlood', e.target.checked)}
                    className="mr-2"
                  />
                  Card Blood
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.opdNote}
                    onChange={(e) => handleInputChange('opdNote', e.target.checked)}
                    className="mr-2"
                  />
                  OPD Note
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.printHeader}
                  onChange={(e) => handleInputChange('printHeader', e.target.checked)}
                  className="mr-2"
                />
                <label>Print Header</label>
              </div>
            </div>
          </div>

          {/* Test Table */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold">Investigation Tests</h3>
              <button
                type="button"
                onClick={addNewTest}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Add Test
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300 dark:border-gray-600">
                <thead>
                  <tr className="bg-gray-100 dark:bg-gray-700">
                    <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">No.</th>
                    <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">Test Name</th>
                    <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">Report Date</th>
                    <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">Qty.</th>
                    <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">Rate</th>
                    <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">Act Rate</th>
                    <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">Sv. Amt.</th>
                    <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">Disc. Amt.</th>
                    <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">Amount</th>
                    <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">Comm %</th>
                    <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">Cm. Amt</th>
                    <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tests.map((test) => (
                    <tr key={test.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="border border-gray-300 dark:border-gray-600 p-2">{test.id}</td>
                      <td className="border border-gray-300 dark:border-gray-600 p-2">
                        <input
                          type="text"
                          value={test.testName}
                          onChange={(e) => handleTestChange(test.id, 'testName', e.target.value)}
                          className="w-full p-1 border rounded"
                        />
                      </td>
                      <td className="border border-gray-300 dark:border-gray-600 p-2">
                        <input
                          type="date"
                          value={test.reportDate}
                          onChange={(e) => handleTestChange(test.id, 'reportDate', e.target.value)}
                          className="w-full p-1 border rounded"
                        />
                      </td>
                      <td className="border border-gray-300 dark:border-gray-600 p-2">
                        <input
                          type="number"
                          value={test.qty}
                          onChange={(e) => handleTestChange(test.id, 'qty', e.target.value)}
                          className="w-full p-1 border rounded"
                        />
                      </td>
                      <td className="border border-gray-300 dark:border-gray-600 p-2">
                        <input
                          type="number"
                          value={test.rate}
                          onChange={(e) => handleTestChange(test.id, 'rate', e.target.value)}
                          className="w-full p-1 border rounded"
                        />
                      </td>
                      <td className="border border-gray-300 dark:border-gray-600 p-2">
                        <input
                          type="number"
                          value={test.actRate}
                          onChange={(e) => handleTestChange(test.id, 'actRate', e.target.value)}
                          className="w-full p-1 border rounded"
                        />
                      </td>
                      <td className="border border-gray-300 dark:border-gray-600 p-2">
                        <input
                          type="number"
                          value={test.svAmt}
                          onChange={(e) => handleTestChange(test.id, 'svAmt', e.target.value)}
                          className="w-full p-1 border rounded"
                        />
                      </td>
                      <td className="border border-gray-300 dark:border-gray-600 p-2">
                        <input
                          type="number"
                          value={test.discAmt}
                          onChange={(e) => handleTestChange(test.id, 'discAmt', e.target.value)}
                          className="w-full p-1 border rounded"
                        />
                      </td>
                      <td className="border border-gray-300 dark:border-gray-600 p-2">
                        <input
                          type="number"
                          value={test.amount}
                          onChange={(e) => handleTestChange(test.id, 'amount', e.target.value)}
                          className="w-full p-1 border rounded"
                        />
                      </td>
                      <td className="border border-gray-300 dark:border-gray-600 p-2">
                        <input
                          type="number"
                          value={test.commPercent}
                          onChange={(e) => handleTestChange(test.id, 'commPercent', e.target.value)}
                          className="w-full p-1 border rounded"
                        />
                      </td>
                      <td className="border border-gray-300 dark:border-gray-600 p-2">
                        <input
                          type="number"
                          value={test.commAmt}
                          onChange={(e) => handleTestChange(test.id, 'commAmt', e.target.value)}
                          className="w-full p-1 border rounded"
                        />
                      </td>
                      <td className="border border-gray-300 dark:border-gray-600 p-2">
                        <button
                          type="button"
                          onClick={() => removeTest(test.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Amount Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Gross Amount</label>
                <input
                  type="number"
                  value={formData.grossAmount}
                  onChange={(e) => handleInputChange('grossAmount', e.target.value)}
                  className="w-full p-2 border rounded"
                  readOnly
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Sv. Chrg</label>
                <input
                  type="number"
                  value={formData.svCharge}
                  onChange={(e) => handleInputChange('svCharge', e.target.value)}
                  className="w-full p-2 border rounded"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Disc. %</label>
                <input
                  type="number"
                  value={formData.discPercent}
                  onChange={(e) => handleInputChange('discPercent', e.target.value)}
                  className="w-full p-2 border rounded"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Collection Charge</label>
                <input
                  type="number"
                  value={formData.collectionCharge}
                  onChange={(e) => handleInputChange('collectionCharge', e.target.value)}
                  className="w-full p-2 border rounded"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Round Off Figure (-)</label>
                <input
                  type="number"
                  value={formData.roundOffFigure}
                  onChange={(e) => handleInputChange('roundOffFigure', e.target.value)}
                  className="w-full p-2 border rounded"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Net Amount</label>
                <input
                  type="number"
                  value={formData.netAmount}
                  onChange={(e) => handleInputChange('netAmount', e.target.value)}
                  className="w-full p-2 border rounded font-semibold"
                  readOnly
                />
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" />
                <label className="text-sm">Paid Amount</label>
                <input
                  type="number"
                  value={formData.paidAmount}
                  onChange={(e) => handleInputChange('paidAmount', e.target.value)}
                  className="flex-1 p-2 border rounded"
                />
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" />
                <label className="text-sm">Due Amount</label>
                <input
                  type="number"
                  value={formData.dueAmount}
                  onChange={(e) => handleInputChange('dueAmount', e.target.value)}
                  className="flex-1 p-2 border rounded"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-4">
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save Bill
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default function IndoorBillingPage() {
  const [bills, setBills] = useState([
    {
      id: 1,
      billNo: 'IB001',
      date: '2024-01-15',
      patientName: 'John Doe',
      bedNo: '101',
      totalAmount: 1500,
      paidAmount: 1000,
      dueAmount: 500,
      status: 'Partial'
    },
    {
      id: 2,
      billNo: 'IB002',
      date: '2024-01-16',
      patientName: 'Jane Smith',
      bedNo: '205',
      totalAmount: 2000,
      paidAmount: 2000,
      dueAmount: 0,
      status: 'Paid'
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBill, setEditingBill] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddBill = (billData) => {
    if (editingBill) {
      setBills(bills.map(bill => 
        bill.id === editingBill.id 
          ? { ...bill, ...billData, id: editingBill.id }
          : bill
      ));
      toast.success('Bill updated successfully!');
    } else {
      const newBill = {
        ...billData,
        id: bills.length + 1,
        status: billData.dueAmount > 0 ? 'Partial' : 'Paid'
      };
      setBills([...bills, newBill]);
      toast.success('Bill added successfully!');
    }
    setIsModalOpen(false);
    setEditingBill(null);
  };

  const handleEditBill = (bill) => {
    setEditingBill(bill);
    setIsModalOpen(true);
  };

  const handleDeleteBill = (id) => {
    setBills(bills.filter(bill => bill.id !== id));
    toast.success('Bill deleted successfully!');
  };

  const filteredBills = bills.filter(bill =>
    bill.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bill.billNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    { key: 'billNo', label: 'Bill No.' },
    { key: 'date', label: 'Date' },
    { key: 'patientName', label: 'Patient Name' },
    { key: 'bedNo', label: 'Bed No.' },
    { key: 'totalAmount', label: 'Total Amount', render: (value) => `₹${value}` },
    { key: 'paidAmount', label: 'Paid Amount', render: (value) => `₹${value}` },
    { key: 'dueAmount', label: 'Due Amount', render: (value) => `₹${value}` },
    { 
      key: 'status', 
      label: 'Status',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'Paid' 
            ? 'bg-green-100 text-green-800' 
            : 'bg-yellow-100 text-yellow-800'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, bill) => (
        <div className="flex space-x-2">
          <button
            onClick={() => handleEditBill(bill)}
            className="text-blue-600 hover:text-blue-800"
          >
            <Edit size={16} />
          </button>
          <button
            onClick={() => handleDeleteBill(bill.id)}
            className="text-red-600 hover:text-red-800"
          >
            <Trash2 size={16} />
          </button>
          <button className="text-gray-600 hover:text-gray-800">
            <Printer size={16} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Indoor Investigation Bills
        </h1>
        <Button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Add New Bill</span>
        </Button>
      </div>

      <div className="bg-white dark:bg-gray-800 shadow rounded-lg">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search bills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>
          </div>
        </div>

        <Table
          data={filteredBills}
          columns={columns}
        />
      </div>

      <AddIndoorBillModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingBill(null);
        }}
        onSubmit={handleAddBill}
        initialData={editingBill}
      />
    </div>
  );
}