'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import Button from '@/components/Button';
import Table from '@/components/Table';
import { Search, User, Calendar, FileText, Printer, Edit, Trash2, Plus } from 'lucide-react';

export default function OutdoorBillingPage() {
  const [outdoorBills, setOutdoorBills] = useState([
    {
      id: 1,
      billNo: 'OB001',
      date: '2023-08-15',
      patientName: 'John Doe',
      phone: '9876543210',
      referredBy: 'Dr. Smith',
      netAmount: '1500.00',
      paymentType: 'Cash'
    },
    {
      id: 2,
      billNo: 'OB002',
      date: '2023-08-16',
      patientName: 'Jane Smith',
      phone: '9876543211',
      referredBy: 'Dr. Johnson',
      netAmount: '2000.00',
      paymentType: 'Credit'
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

  const handleDelete = (bill) => {
    if (confirm('Are you sure you want to delete this outdoor bill?')) {
      setOutdoorBills(outdoorBills.filter(b => b.id !== bill.id));
      toast.success('Outdoor bill deleted successfully');
    }
  };

  const handleSubmit = (formData) => {
    if (editingData) {
      // Update existing bill
      setOutdoorBills(outdoorBills.map(bill =>
        bill.id === editingData.id
          ? { ...bill, ...formData }
          : bill
      ));
      toast.success('Outdoor bill updated successfully');
    } else {
      // Add new bill
      const newBill = {
        id: outdoorBills.length + 1,
        ...formData
      };
      setOutdoorBills([...outdoorBills, newBill]);
      toast.success('Outdoor bill added successfully');
    }
    setIsModalOpen(false);
    setEditingData(null);
  };

  const columns = [
    { key: 'billNo', label: 'Bill No.' },
    { key: 'date', label: 'Date' },
    { key: 'patientName', label: 'Patient Name' },
    { key: 'phone', label: 'Phone' },
    { key: 'referredBy', label: 'Referred By' },
    { key: 'netAmount', label: 'Net Amount' },
    { key: 'paymentType', label: 'Payment Type' }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Outdoor Billing
        </h1>
        <Button onClick={handleAddClick}>
          Add New Bill
        </Button>
      </div>

      <Table
        columns={columns}
        data={outdoorBills}
        onEdit={handleEditClick}
        onDelete={handleDelete}
      />

      <AddOutdoorBillModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingData}
      />
    </div>
  );
}

const AddOutdoorBillModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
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
    totalComm: '',
    paymentType: 'Credit',
    cordBlood: false,
    opdNote: false,
    opdNoteValue: '',
    printHeader: false,
    collectorName: '',
    labName: '',
    grossAmount: '',
    svCharge: '',
    discPercent: '',
    collectionCharge: '',
    roundOffFigure: '',
    netAmount: '',
    paidAmount: '',
    dueAmount: '',
    createdBy: '',
    modifiedBy: '',
    createdDate: '',
    modifiedDate: ''
  });

  const [tests, setTests] = useState([
    {
      id: 1,
      testName: '',
      reportDate: '',
      qty: '',
      rate: '',
      actRate: '',
      svAmt: '',
      discAmt: '',
      amount: '',
      commPercent: '',
      commAmt: ''
    }
  ]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTestChange = (id, field, value) => {
    setTests(prev => prev.map(test => 
      test.id === id ? { ...test, [field]: value } : test
    ));
  };

  const addNewTest = () => {
    const newTest = {
      id: tests.length + 1,
      testName: '',
      reportDate: '',
      qty: '',
      rate: '',
      actRate: '',
      svAmt: '',
      discAmt: '',
      amount: '',
      commPercent: '',
      commAmt: ''
    };
    setTests([...tests, newTest]);
  };

  const removeTest = (id) => {
    setTests(tests.filter(test => test.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...formData, tests });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto m-4">
        <div className="bg-blue-600 text-white px-4 py-2 rounded-t-lg flex justify-between items-center">
          <h1 className="text-lg font-semibold">
            {initialData ? 'Edit Outdoor Investigation Bill' : 'Add Outdoor Investigation Bill'}
          </h1>
          <button onClick={onClose} className="text-white hover:text-gray-200">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {/* Top Section with Bill Details */}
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

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Report Id</label>
                    <input
                      type="text"
                      value={formData.reportId}
                      onChange={(e) => handleInputChange('reportId', e.target.value)}
                      className="w-full p-2 border rounded"
                    />
                  </div>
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

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Patient Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full p-2 border rounded"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Phone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="w-full p-2 border rounded"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-medium mb-1">Address</label>
                  <textarea
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    className="w-full p-2 border rounded"
                    rows="2"
                  />
                </div>
              </div>
            </div>

            {/* Right Side - Additional Info */}
            <div className="space-y-4">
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

              <div>
                <label className="block text-sm font-medium mb-1">Lab Name</label>
                <input
                  type="text"
                  value={formData.labName}
                  onChange={(e) => handleInputChange('labName', e.target.value)}
                  className="w-full p-2 border rounded"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Payment Type</label>
                <div className="flex gap-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="paymentType"
                      value="Credit"
                      checked={formData.paymentType === 'Credit'}
                      onChange={(e) => handleInputChange('paymentType', e.target.value)}
                      className="mr-2"
                    />
                    Credit
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="paymentType"
                      value="Cash"
                      checked={formData.paymentType === 'Cash'}
                      onChange={(e) => handleInputChange('paymentType', e.target.value)}
                      className="mr-2"
                    />
                    Cash
                  </label>
                </div>
              </div>

              <div className="flex gap-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.cordBlood}
                    onChange={(e) => handleInputChange('cordBlood', e.target.checked)}
                    className="mr-2"
                  />
                  Cord Blood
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
                Add New Test
              </button>
            </div>

            <Table
              columns={[
                { key: 'no', label: 'No.' },
                { key: 'testName', label: 'Test Name' },
                { key: 'reportDate', label: 'Report Date' },
                { key: 'qty', label: 'Qty.' },
                { key: 'rate', label: 'Rate' },
                { key: 'actRate', label: 'Act Rate' },
                { key: 'svAmt', label: 'Sv. Amt.' },
                { key: 'discAmt', label: 'Disc. Amt.' },
                { key: 'amount', label: 'Amount' },
                { key: 'commPercent', label: 'Comm %' },
                { key: 'commAmt', label: 'Cm. Amt' },
                { key: 'actions', label: 'Actions' }
              ]}
              data={tests.map((test, index) => ({
                no: index + 1,
                testName: (
                  <input
                    type="text"
                    value={test.testName}
                    onChange={(e) => handleTestChange(test.id, 'testName', e.target.value)}
                    className="w-full border-none outline-none"
                    placeholder="Test name"
                  />
                ),
                reportDate: (
                  <input
                    type="date"
                    value={test.reportDate}
                    onChange={(e) => handleTestChange(test.id, 'reportDate', e.target.value)}
                    className="w-full border-none outline-none"
                  />
                ),
                qty: (
                  <input
                    type="number"
                    value={test.qty}
                    onChange={(e) => handleTestChange(test.id, 'qty', e.target.value)}
                    className="w-full border-none outline-none text-center"
                    placeholder="1"
                  />
                ),
                rate: (
                  <input
                    type="number"
                    step="0.01"
                    value={test.rate}
                    onChange={(e) => handleTestChange(test.id, 'rate', e.target.value)}
                    className="w-full border-none outline-none text-right"
                    placeholder="0.00"
                  />
                ),
                actRate: (
                  <input
                    type="number"
                    step="0.01"
                    value={test.actRate}
                    onChange={(e) => handleTestChange(test.id, 'actRate', e.target.value)}
                    className="w-full border-none outline-none text-right"
                    placeholder="0.00"
                  />
                ),
                svAmt: (
                  <input
                    type="number"
                    step="0.01"
                    value={test.svAmt}
                    onChange={(e) => handleTestChange(test.id, 'svAmt', e.target.value)}
                    className="w-full border-none outline-none text-right"
                    placeholder="0.00"
                  />
                ),
                discAmt: (
                  <input
                    type="number"
                    step="0.01"
                    value={test.discAmt}
                    onChange={(e) => handleTestChange(test.id, 'discAmt', e.target.value)}
                    className="w-full border-none outline-none text-right"
                    placeholder="0.00"
                  />
                ),
                amount: (
                  <input
                    type="number"
                    step="0.01"
                    value={test.amount}
                    onChange={(e) => handleTestChange(test.id, 'amount', e.target.value)}
                    className="w-full border-none outline-none text-right"
                    placeholder="0.00"
                  />
                ),
                commPercent: (
                  <input
                    type="number"
                    step="0.01"
                    value={test.commPercent}
                    onChange={(e) => handleTestChange(test.id, 'commPercent', e.target.value)}
                    className="w-full border-none outline-none text-right"
                    placeholder="0.00"
                  />
                ),
                commAmt: (
                  <input
                    type="number"
                    step="0.01"
                    value={test.commAmt}
                    onChange={(e) => handleTestChange(test.id, 'commAmt', e.target.value)}
                    className="w-full border-none outline-none text-right"
                    placeholder="0.00"
                  />
                ),
                actions: (
                  <button
                    type="button"
                    onClick={() => removeTest(test.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                )
              }))}
            />
          </div>

          {/* Bottom Section - Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-gray-50 p-4 rounded">
                <h3 className="font-semibold mb-3">Summary</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Total Comm.</label>
                    <input
                      type="text"
                      value={formData.totalComm}
                      onChange={(e) => handleInputChange('totalComm', e.target.value)}
                      className="w-full p-2 border rounded"
                      placeholder="0.00"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">OPD Note Value</label>
                    <input
                      type="text"
                      value={formData.opdNoteValue}
                      onChange={(e) => handleInputChange('opdNoteValue', e.target.value)}
                      className="w-full p-2 border rounded"
                      placeholder="0.00"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded">
                <h3 className="font-semibold mb-3">Amount Summary</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Gross Amount:</span>
                    <span>{formData.grossAmount || '0.00'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sv. Chrg:</span>
                    <span>{formData.svCharge || '0.00'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Disc %:</span>
                    <span>{formData.discPercent || '0.00'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Collection Charge:</span>
                    <span>{formData.collectionCharge || '0.00'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Round Off Figure:</span>
                    <span>{formData.roundOffFigure || '0.00'}</span>
                  </div>
                  <div className="flex justify-between font-semibold">
                    <span>Net Amount:</span>
                    <span>{formData.netAmount || '0.00'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-4">
            <Button type="button" variant="secondary" onClick={onClose}>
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
