'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';

const AddHaematologyModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    refNo: '',
    reportDate: '',
    selectPatient: '',
    testDate: '',
    patientIDNo: '',
    deliveredTo: '',
    age: '',
    ageUnit: 'YEARS',
    gender: 'Male',
    patientType: 'Normal',
    reportHeader: '',
    // Haematology test fields
    hb: '',
    hbRefRange: '',
    hbHsr: '',
    hbReportId: '',
    rbc: '',
    rbcRefRange: '',
    rbcHsr: '',
    rbcReportId: '',
    wbc: '',
    wbcRefRange: '',
    wbcHsr: '',
    wbcReportId: '',
    platelet: '',
    plateletRefRange: '',
    plateletHsr: '',
    plateletReportId: '',
    hematocrit: '',
    hematocritRefRange: '',
    hematocritHsr: '',
    hematocritReportId: '',
    mcv: '',
    mcvRefRange: '',
    mcvHsr: '',
    mcvReportId: '',
    mch: '',
    mchRefRange: '',
    mchHsr: '',
    mchReportId: '',
    mchc: '',
    mchcRefRange: '',
    mchcHsr: '',
    mchcReportId: '',
    // Additional fields
    inChargePathologist: '',
    consultant: '',
    technicianInitials: '',
    sampleCollectedAtLab: false,
    notes: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const testParameters = [
    { key: 'hb', label: 'Hb', defaultRange: '10.0-11.00/cu mm' },
    { key: 'rbc', label: 'RBC', defaultRange: '4.5-5.5 million/cu mm' },
    { key: 'wbc', label: 'WBC', defaultRange: '4000-11000/cu mm' },
    { key: 'platelet', label: 'Platelet Count', defaultRange: '150000-450000/cu mm' },
    { key: 'hematocrit', label: 'Hematocrit', defaultRange: '36-46%' },
    { key: 'mcv', label: 'MCV', defaultRange: '80-100 fL' },
    { key: 'mch', label: 'MCH', defaultRange: '27-32 pg' },
    { key: 'mchc', label: 'MCHC', defaultRange: '32-36%' }
  ];

  return (
    <AddModal
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      title={initialData ? 'Edit Haematology Report' : 'Add New Haematology Report'}
    >
      <div className="space-y-4 max-h-[70vh] overflow-y-auto p-1">
        {/* Patient and Report Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Ref. No.
            </label>
            <input
              type="text"
              value={formData.refNo}
              onChange={e => handleInputChange('refNo', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Enter Reference Number"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Report Date
            </label>
            <input
              type="date"
              value={formData.reportDate}
              onChange={e => handleInputChange('reportDate', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Select Patient
            </label>
            <input
              type="text"
              value={formData.selectPatient}
              onChange={e => handleInputChange('selectPatient', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Patient Name"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Test Date
            </label>
            <input
              type="date"
              value={formData.testDate}
              onChange={e => handleInputChange('testDate', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Patient I.D. No.
            </label>
            <input
              type="text"
              value={formData.patientIDNo}
              onChange={e => handleInputChange('patientIDNo', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Patient ID Number"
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
              placeholder="Delivered To"
            />
          </div>
        </div>

        {/* Patient Details */}
        <div className="border-t pt-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Patient Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Age
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={formData.age}
                  onChange={e => handleInputChange('age', e.target.value)}
                  className="mt-1 block w-2/3 rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                  placeholder="Age"
                />
                <select
                  value={formData.ageUnit}
                  onChange={e => handleInputChange('ageUnit', e.target.value)}
                  className="mt-1 block w-1/3 rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                >
                  <option value="YEARS">YEARS</option>
                  <option value="MONTHS">MONTHS</option>
                  <option value="DAYS">DAYS</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Gender
              </label>
              <div className="flex gap-4 mt-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="Male"
                    checked={formData.gender === 'Male'}
                    onChange={e => handleInputChange('gender', e.target.value)}
                    className="mr-2"
                  />
                  Male
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="Female"
                    checked={formData.gender === 'Female'}
                    onChange={e => handleInputChange('gender', e.target.value)}
                    className="mr-2"
                  />
                  Female
                </label>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Patient Type
              </label>
              <div className="flex flex-col gap-2 mt-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="Normal"
                    checked={formData.patientType === 'Normal'}
                    onChange={e => handleInputChange('patientType', e.target.value)}
                    className="mr-2"
                  />
                  Normal
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="Children"
                    checked={formData.patientType === 'Children'}
                    onChange={e => handleInputChange('patientType', e.target.value)}
                    className="mr-2"
                  />
                  Children
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="Baby"
                    checked={formData.patientType === 'Baby'}
                    onChange={e => handleInputChange('patientType', e.target.value)}
                    className="mr-2"
                  />
                  Baby
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Report Header */}
        <div className="border-t pt-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Report Header</h3>
          <div>
            <input
              type="text"
              value={formData.reportHeader}
              onChange={e => handleInputChange('reportHeader', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Report Header"
            />
          </div>
        </div>

        {/* Test Parameters */}
        <div className="border-t pt-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Test Parameters</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 dark:border-gray-600">
              <thead className="bg-gray-100 dark:bg-gray-700">
                <tr>
                  <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">Type</th>
                  <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">DC-Cnt</th>
                  <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">Details</th>
                  <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">Ref. Range</th>
                  <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">MSR</th>
                  <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">Report ID</th>
                </tr>
              </thead>
              <tbody>
                {testParameters.map((param) => (
                  <tr key={param.key}>
                    <td className="border border-gray-300 dark:border-gray-600 p-2">
                      <input
                        type="text"
                        value={formData[`${param.key}Type`]}
                        onChange={e => handleInputChange(`${param.key}Type`, e.target.value)}
                        className="w-full rounded border dark:border-gray-600 p-1 dark:bg-gray-800"
                        placeholder="Type"
                      />
                    </td>
                    <td className="border border-gray-300 dark:border-gray-600 p-2">
                      <input
                        type="text"
                        value={formData[`${param.key}DcCnt`]}
                        onChange={e => handleInputChange(`${param.key}DcCnt`, e.target.value)}
                        className="w-full rounded border dark:border-gray-600 p-1 dark:bg-gray-800"
                        placeholder="DC-Cnt"
                      />
                    </td>
                    <td className="border border-gray-300 dark:border-gray-600 p-2">
                      <input
                        type="text"
                        value={formData[param.key]}
                        onChange={e => handleInputChange(param.key, e.target.value)}
                        className="w-full rounded border dark:border-gray-600 p-1 dark:bg-gray-800"
                        placeholder="Details"
                      />
                    </td>
                    <td className="border border-gray-300 dark:border-gray-600 p-2">
                      <input
                        type="text"
                        value={formData[`${param.key}RefRange`]}
                        onChange={e => handleInputChange(`${param.key}RefRange`, e.target.value)}
                        className="w-full rounded border dark:border-gray-600 p-1 dark:bg-gray-800"
                        placeholder="Reference Range"
                      />
                    </td>
                    <td className="border border-gray-300 dark:border-gray-600 p-2">
                      <input
                        type="text"
                        value={formData[`${param.key}Msr`]}
                        onChange={e => handleInputChange(`${param.key}Msr`, e.target.value)}
                        className="w-full rounded border dark:border-gray-600 p-1 dark:bg-gray-800"
                        placeholder="MSR"
                      />
                    </td>
                    <td className="border border-gray-300 dark:border-gray-600 p-2">
                      <input
                        type="text"
                        value={formData[`${param.key}ReportId`]}
                        onChange={e => handleInputChange(`${param.key}ReportId`, e.target.value)}
                        className="w-full rounded border dark:border-gray-600 p-1 dark:bg-gray-800"
                        placeholder="Report ID"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Staff Information */}
        <div className="border-t pt-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Staff Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                In Charge / Pathologist
              </label>
              <input
                type="text"
                value={formData.inChargePathologist}
                onChange={e => handleInputChange('inChargePathologist', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Pathologist Name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Consultant
              </label>
              <input
                type="text"
                value={formData.consultant}
                onChange={e => handleInputChange('consultant', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Consultant Name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Technician Initials
              </label>
              <input
                type="text"
                value={formData.technicianInitials}
                onChange={e => handleInputChange('technicianInitials', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Technician Name/Initials"
              />
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={formData.sampleCollectedAtLab}
                onChange={e => handleInputChange('sampleCollectedAtLab', e.target.checked)}
                className="mr-2"
              />
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Sample Collected at Lab
              </label>
            </div>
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

export default function HaematologyPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingData, setEditingData] = useState(null);

  const handleAddClick = () => {
    setEditingData(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (row) => {
    setEditingData({
      refNo: row.refNo,
      reportDate: '',
      selectPatient: row.selectPatient,
      testDate: '',
      patientIDNo: '',
      deliveredTo: '',
      age: row.age,
      ageUnit: 'YEARS',
      gender: row.gender,
      patientType: 'Normal',
      reportHeader: '',
      hb: row.hbValue,
      hbRefRange: '',
      rbc: '',
      rbcRefRange: '',
      wbc: row.wbcValue,
      wbcRefRange: '',
      platelet: row.plateletValue,
      plateletRefRange: '',
      inChargePathologist: '',
      consultant: '',
      technicianInitials: '',
      sampleCollectedAtLab: false,
      notes: ''
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (data) => {
    console.log('Submitted data:', data);
    toast.success('Haematology report saved successfully!');
    setIsModalOpen(false);
  };

  const handleDelete = (refNo) => {
    if (window.confirm('Are you sure you want to delete this Haematology report?')) {
      console.log('Deleting report:', refNo);
      toast.success('Haematology report deleted successfully!');
    }
  };

  const tableData = [
    {
      id: 1,
      refNo: '',
      reportDate: '',
      selectPatient: '',
      age: '',
      gender: '',
      hbValue: '',
      wbcValue: '',
      plateletValue: '',
      status: 'Pending'
    }
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
          Haematology Reports
        </h1>
        <Button onClick={handleAddClick}>
          Add Haematology Report
        </Button>
      </div>

      <AddHaematologyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingData}
      />

      <Table
        columns={[
          { key: 'refNo', label: 'Ref. No.' },
          { key: 'reportDate', label: 'Report Date' },
          { key: 'selectPatient', label: 'Patient Name' },
          { key: 'age', label: 'Age' },
          { key: 'gender', label: 'Gender' },
          { key: 'hbValue', label: 'Hb Value' },
          { key: 'wbcValue', label: 'WBC Count' },
          { key: 'plateletValue', label: 'Platelet Count' },
          { key: 'status', label: 'Status' },
          { 
            key: 'actions', 
            label: 'Actions', 
            sortable: false,
            render: (row) => (
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEditClick({
                    refNo: row.refNo,
                    reportDate: '',
                    selectPatient: row.selectPatient,
                    testDate: '',
                    patientIDNo: '',
                    deliveredTo: '',
                    age: row.age,
                    ageUnit: 'YEARS',
                    gender: row.gender,
                    patientType: 'Normal',
                    reportHeader: '',
                    hb: row.hbValue,
                    hbRefRange: '',
                    rbc: '',
                    rbcRefRange: '',
                    wbc: row.wbcValue,
                    wbcRefRange: '',
                    platelet: row.plateletValue,
                    plateletRefRange: '',
                    inChargePathologist: '',
                    consultant: '',
                    technicianInitials: '',
                    sampleCollectedAtLab: false,
                    notes: ''
                  })}
                  className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(row.refNo)}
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