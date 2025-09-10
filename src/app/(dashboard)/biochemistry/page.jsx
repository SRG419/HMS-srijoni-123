 'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';

const AddBiochemistryReportModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    refNo: '',
    reportDate: '',
    testDate: '',
    age: '',
    ageUnit: 'YEARS',
    gender: 'Male',
    patientName: '',
    patientId: '',
    testName: 'REPORT ON BIO-CHEMISTRY',
    deliveredTo: '',
    bedNo: '',
    reportHeader: 'REPORT ON BIO-CHEMISTRY',
    // Bilirubin Tests
    bilirubinTotal: '',
    bilirubinTotalMethod: 'CIAZO (0.8 C)',
    bilirubinTotalType: 'S',
    bilirubinTotalDetails: '',
    bilirubinTotalRange: 'ADULT: UP TO 1.1 mg/dl',
    bilirubinTotalMsr: 'mg/dl',
    
    bilirubinConj: '',
    bilirubinConjMethod: '',
    bilirubinConjType: 'S',
    bilirubinConjDetails: '',
    bilirubinConjRange: 'ADULT AND NEONATE: 0.0 - 0.2 mg/dl',
    bilirubinConjMsr: 'mg/dl',
    
    bilirubinUnconj: '',
    bilirubinUnconjMethod: '',
    bilirubinUnconjType: 'S',
    bilirubinUnconjDetails: '',
    bilirubinUnconjRange: '',
    bilirubinUnconjMsr: 'mg/dl',
    
    // Additional biochemistry parameters
    glucose: '',
    glucoseMethod: 'GOD-POD',
    glucoseType: 'S',
    glucoseDetails: '',
    glucoseRange: 'FASTING: 70-110 mg/dl',
    glucoseMsr: 'mg/dl',
    
    urea: '',
    ureaMethod: 'UREASE',
    ureaType: 'S',
    ureaDetails: '',
    ureaRange: '15-45 mg/dl',
    ureaMsr: 'mg/dl',
    
    creatinine: '',
    creatinineMethod: 'JAFFE',
    creatinineType: 'S',
    creatinineDetails: '',
    creatinineRange: 'MALE: 0.7-1.4 mg/dl, FEMALE: 0.6-1.2 mg/dl',
    creatinineMsr: 'mg/dl',
    
    cholesterol: '',
    cholesterolMethod: 'CHOD-POD',
    cholesterolType: 'S',
    cholesterolDetails: '',
    cholesterolRange: 'DESIRABLE: <200 mg/dl',
    cholesterolMsr: 'mg/dl',
    
    triglycerides: '',
    triglyceridesMethod: 'GPO-POD',
    triglyceridesType: 'S',
    triglyceridesDetails: '',
    triglyceridesRange: '<150 mg/dl',
    triglyceridesMsr: 'mg/dl',
    
    hdl: '',
    hdlMethod: 'DIRECT',
    hdlType: 'S',
    hdlDetails: '',
    hdlRange: 'MALE: >40 mg/dl, FEMALE: >50 mg/dl',
    hdlMsr: 'mg/dl',
    
    ldl: '',
    ldlMethod: 'CALCULATED',
    ldlType: 'S',
    ldlDetails: '',
    ldlRange: '<100 mg/dl',
    ldlMsr: 'mg/dl',
    
    sgot: '',
    sgotMethod: 'IFCC',
    sgotType: 'S',
    sgotDetails: '',
    sgotRange: 'MALE: <40 U/L, FEMALE: <32 U/L',
    sgotMsr: 'U/L',
    
    sgpt: '',
    sgptMethod: 'IFCC',
    sgptType: 'S',
    sgptDetails: '',
    sgptRange: 'MALE: <41 U/L, FEMALE: <32 U/L',
    sgptMsr: 'U/L',
    
    // Staff Information
    inCharge: 'DR SUNIEL SINGH',
    biochemist: 'MR S.R.SARKAR',
    sampleCollectedAtLab: false,
    
    // Notes
    bioChemistryNote: 'Bio Chemistry Note-2',
    impression: '',
    notes: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const biochemistryParameters = [
    {
      id: 'bilirubinTotal',
      label: 'BILIRUBIN (TOTAL)',
      method: formData.bilirubinTotalMethod,
      type: formData.bilirubinTotalType,
      details: formData.bilirubinTotalDetails,
      range: formData.bilirubinTotalRange,
      msr: formData.bilirubinTotalMsr,
      value: formData.bilirubinTotal,
      methodOptions: ['CIAZO (0.8 C)', 'DPD', 'MALLOY-EVELYN']
    },
    {
      id: 'bilirubinConj',
      label: 'BILIRUBIN (CONJ.)',
      method: formData.bilirubinConjMethod,
      type: formData.bilirubinConjType,
      details: formData.bilirubinConjDetails,
      range: formData.bilirubinConjRange,
      msr: formData.bilirubinConjMsr,
      value: formData.bilirubinConj,
      methodOptions: ['DIRECT', 'MALLOY-EVELYN']
    },
    {
      id: 'bilirubinUnconj',
      label: 'BILIRUBIN (UNCONJ.)',
      method: formData.bilirubinUnconjMethod,
      type: formData.bilirubinUnconjType,
      details: formData.bilirubinUnconjDetails,
      range: formData.bilirubinUnconjRange,
      msr: formData.bilirubinUnconjMsr,
      value: formData.bilirubinUnconj,
      methodOptions: ['CALCULATED', 'INDIRECT']
    },
    {
      id: 'glucose',
      label: 'GLUCOSE',
      method: formData.glucoseMethod,
      type: formData.glucoseType,
      details: formData.glucoseDetails,
      range: formData.glucoseRange,
      msr: formData.glucoseMsr,
      value: formData.glucose,
      methodOptions: ['GOD-POD', 'HEXOKINASE', 'GLUCOSE OXIDASE']
    },
    {
      id: 'urea',
      label: 'UREA',
      method: formData.ureaMethod,
      type: formData.ureaType,
      details: formData.ureaDetails,
      range: formData.ureaRange,
      msr: formData.ureaMsr,
      value: formData.urea,
      methodOptions: ['UREASE', 'DIACETYL MONOXIME']
    },
    {
      id: 'creatinine',
      label: 'CREATININE',
      method: formData.creatinineMethod,
      type: formData.creatinineType,
      details: formData.creatinineDetails,
      range: formData.creatinineRange,
      msr: formData.creatinineMsr,
      value: formData.creatinine,
      methodOptions: ['JAFFE', 'ENZYMATIC']
    },
    {
      id: 'cholesterol',
      label: 'CHOLESTEROL',
      method: formData.cholesterolMethod,
      type: formData.cholesterolType,
      details: formData.cholesterolDetails,
      range: formData.cholesterolRange,
      msr: formData.cholesterolMsr,
      value: formData.cholesterol,
      methodOptions: ['CHOD-POD', 'ENZYMATIC']
    },
    {
      id: 'triglycerides',
      label: 'TRIGLYCERIDES',
      method: formData.triglyceridesMethod,
      type: formData.triglyceridesType,
      details: formData.triglyceridesDetails,
      range: formData.triglyceridesRange,
      msr: formData.triglyceridesMsr,
      value: formData.triglycerides,
      methodOptions: ['GPO-POD', 'ENZYMATIC']
    },
    {
      id: 'hdl',
      label: 'HDL CHOLESTEROL',
      method: formData.hdlMethod,
      type: formData.hdlType,
      details: formData.hdlDetails,
      range: formData.hdlRange,
      msr: formData.hdlMsr,
      value: formData.hdl,
      methodOptions: ['DIRECT', 'PRECIPITATION']
    },
    {
      id: 'ldl',
      label: 'LDL CHOLESTEROL',
      method: formData.ldlMethod,
      type: formData.ldlType,
      details: formData.ldlDetails,
      range: formData.ldlRange,
      msr: formData.ldlMsr,
      value: formData.ldl,
      methodOptions: ['CALCULATED', 'DIRECT']
    },
    {
      id: 'sgot',
      label: 'SGOT (AST)',
      method: formData.sgotMethod,
      type: formData.sgotType,
      details: formData.sgotDetails,
      range: formData.sgotRange,
      msr: formData.sgotMsr,
      value: formData.sgot,
      methodOptions: ['IFCC', 'KINETIC']
    },
    {
      id: 'sgpt',
      label: 'SGPT (ALT)',
      method: formData.sgptMethod,
      type: formData.sgptType,
      details: formData.sgptDetails,
      range: formData.sgptRange,
      msr: formData.sgptMsr,
      value: formData.sgpt,
      methodOptions: ['IFCC', 'KINETIC']
    }
  ];

  return (
    <AddModal
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      title={initialData ? 'Edit Biochemistry Report' : 'Add New Biochemistry Report'}
    >
      <div className="space-y-6 max-h-[80vh] overflow-y-auto p-1">
        {/* Patient and Report Info */}
        <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Patient Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Ref No. *
              </label>
              <input
                type="text"
                value={formData.refNo}
                onChange={e => handleInputChange('refNo', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="25260/000470"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Report Date *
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
                Patient Name *
              </label>
              <input
                type="text"
                value={formData.patientName}
                onChange={e => handleInputChange('patientName', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="RIKTA CHAKRABORTY"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Patient ID No.
              </label>
              <input
                type="text"
                value={formData.patientId}
                onChange={e => handleInputChange('patientId', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="25260SH000843"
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
                placeholder="S/O RIKTA CHAKRABORTY"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Age
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={formData.age}
                  onChange={e => handleInputChange('age', e.target.value)}
                  className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                  placeholder="0"
                />
                <select
                  value={formData.ageUnit}
                  onChange={e => handleInputChange('ageUnit', e.target.value)}
                  className="mt-1 block rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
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
              <div className="mt-1 flex space-x-4">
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
                Bed No.
              </label>
              <input
                type="text"
                value={formData.bedNo}
                onChange={e => handleInputChange('bedNo', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="402"
              />
            </div>
          </div>
        </div>

        {/* Biochemistry Parameters Table */}
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Biochemistry Parameters</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-700 uppercase bg-gray-200 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-3 py-2">Description</th>
                  <th scope="col" className="px-3 py-2">Method</th>
                  <th scope="col" className="px-3 py-2">Type</th>
                  <th scope="col" className="px-3 py-2">Details</th>
                  <th scope="col" className="px-3 py-2">Ref. Range</th>
                  <th scope="col" className="px-3 py-2">Msr.</th>
                </tr>
              </thead>
              <tbody>
                {biochemistryParameters.map(param => (
                  <tr key={param.id} className="border-b dark:border-gray-700">
                    <td className="px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                      {param.label}
                    </td>
                    <td className="px-3 py-2">
                      <select
                        value={param.method}
                        onChange={e => handleInputChange(`${param.id}Method`, e.target.value)}
                        className="block w-full text-xs rounded-md border dark:border-gray-700 shadow-sm p-1 dark:bg-gray-800"
                      >
                        <option value="">Select Method</option>
                        {param.methodOptions.map(opt => 
                          <option key={opt} value={opt}>{opt}</option>
                        )}
                      </select>
                    </td>
                    <td className="px-3 py-2">
                      <select
                        value={param.type}
                        onChange={e => handleInputChange(`${param.id}Type`, e.target.value)}
                        className="block w-full text-xs rounded-md border dark:border-gray-700 shadow-sm p-1 dark:bg-gray-800"
                      >
                        <option value="S">S</option>
                        <option value="P">P</option>
                        <option value="U">U</option>
                        <option value="W">W</option>
                      </select>
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="text"
                        value={param.value}
                        onChange={e => handleInputChange(param.id, e.target.value)}
                        className="block w-full text-xs rounded-md border dark:border-gray-700 shadow-sm p-1 dark:bg-gray-800"
                        placeholder={param.id === 'bilirubinTotal' ? '11.75' : param.id === 'bilirubinConj' ? '1.15' : param.id === 'bilirubinUnconj' ? '10.60' : ''}
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="text"
                        value={param.range}
                        onChange={e => handleInputChange(`${param.id}Range`, e.target.value)}
                        className="block w-full text-xs rounded-md border dark:border-gray-700 shadow-sm p-1 dark:bg-gray-800"
                        placeholder="Normal Range"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="text"
                        value={param.msr}
                        onChange={e => handleInputChange(`${param.id}Msr`, e.target.value)}
                        className="block w-full text-xs rounded-md border dark:border-gray-700 shadow-sm p-1 dark:bg-gray-800"
                        placeholder="Unit"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Staff Information */}
        <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Staff Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                In Charge / Pathologist
              </label>
              <input
                type="text"
                value={formData.inCharge}
                onChange={e => handleInputChange('inCharge', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="DR SUNIEL SINGH"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Biochemist
              </label>
              <input
                type="text"
                value={formData.biochemist}
                onChange={e => handleInputChange('biochemist', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="MR S.R.SARKAR"
              />
            </div>
          </div>
          <div className="mt-4 flex items-center space-x-6">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={formData.sampleCollectedAtLab}
                onChange={e => handleInputChange('sampleCollectedAtLab', e.target.checked)}
                className="mr-2"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">Sample Collected at Lab</span>
            </label>
          </div>
        </div>

        {/* Bio Chemistry Note and Additional Information */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Bio Chemistry Note
            </label>
            <textarea
              value={formData.bioChemistryNote}
              onChange={e => handleInputChange('bioChemistryNote', e.target.value)}
              rows="2"
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Bio Chemistry Note-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Impression
            </label>
            <textarea
              value={formData.impression}
              onChange={e => handleInputChange('impression', e.target.value)}
              rows="4"
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Clinical impression and diagnosis..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Additional Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={e => handleInputChange('notes', e.target.value)}
              rows="3"
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Additional observations or notes..."
            />
          </div>
        </div>
      </div>
    </AddModal>
  );
};

export default function BiochemistryReportsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingData, setEditingData] = useState(null);

  const handleAddClick = () => {
    setEditingData(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (data) => {
    setEditingData({
      refNo: data.refNo,
      reportDate: data.reportDate === '01/09/2025' ? '2025-09-01' : '2025-08-31',
      testDate: '2025-09-01',
      age: data.age,
      ageUnit: 'YEARS',
      gender: data.gender,
      patientName: data.patientName,
      patientId: '25260SH000843',
      testName: 'REPORT ON BIO-CHEMISTRY',
      deliveredTo: 'S/O RIKTA CHAKRABORTY',
      bedNo: data.bedNo || '402',
      reportHeader: 'REPORT ON BIO-CHEMISTRY',
      // Sample data based on the image
      bilirubinTotal: '11.75',
      bilirubinTotalMethod: 'CIAZO (0.8 C)',
      bilirubinTotalRange: 'ADULT: UP TO 1.1 mg/dl',
      bilirubinConj: '1.15',
      bilirubinConjRange: 'ADULT AND NEONATE: 0.0 - 0.2 mg/dl',
      bilirubinUnconj: '10.60',
      inCharge: 'DR SUNIEL SINGH',
      biochemist: 'MR S.R.SARKAR',
      bioChemistryNote: 'Bio Chemistry Note-2',
      impression: 'Elevated bilirubin levels. Further investigation recommended.',
      notes: ''
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (data) => {
    console.log('Submitted biochemistry data:', data);
    toast.success('Biochemistry report saved successfully!');
    setIsModalOpen(false);
  };

  const handleDelete = (refNo) => {
    if (window.confirm('Are you sure you want to delete this biochemistry report?')) {
      console.log('Deleting biochemistry report:', refNo);
      toast.success('Biochemistry report deleted successfully!');
    }
  };

  const tableData = [
    {
      id: 1,
      refNo: '25260/000470',
      reportDate: '01/09/2025',
      patientName: 'RIKTA CHAKRABORTY',
      testName: 'BIO-CHEMISTRY',
      age: '0',
      gender: 'Female',
      bedNo: '402',
      status: 'Completed'
    },
    {
      id: 2,
      refNo: '25259/000469',
      reportDate: '31/08/2025',
      patientName: 'AMIT KUMAR',
      testName: 'BIO-CHEMISTRY',
      age: '45',
      gender: 'Male',
      bedNo: 'OPD',
      status: 'Pending'
    },
    {
      id: 3,
      refNo: '25258/000468',
      reportDate: '30/08/2025',
      patientName: 'SUNITA DEVI',
      testName: 'BIO-CHEMISTRY',
      age: '35',
      gender: 'Female',
      bedNo: '301',
      status: 'Completed'
    }
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Biochemistry Reports
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage biochemistry test reports and patient data
          </p>
        </div>
        <Button onClick={handleAddClick} className="bg-blue-600 hover:bg-blue-700">
          Add Biochemistry Report
        </Button>
      </div>

      <AddBiochemistryReportModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingData}
      />

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <Table
          columns={[
            { key: 'refNo', label: 'Ref No.' },
            { key: 'reportDate', label: 'Report Date' },
            { key: 'patientName', label: 'Patient Name' },
            { key: 'testName', label: 'Test Name' },
            { key: 'age', label: 'Age' },
            { key: 'gender', label: 'Gender' },
            { key: 'bedNo', label: 'Bed No.' },
            { key: 'status', label: 'Status', render: (row) => (
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                row.status === 'Completed' 
                  ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                  : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
              }`}>
                {row.status}
              </span>
            )},
            { 
              key: 'actions', 
              label: 'Actions', 
              sortable: false,
              render: (row) => (
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEditClick(row)}
                    className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(row.refNo)}
                    className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 font-medium"
                  >
                    Delete
                  </button>
                  <button className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300 font-medium">
                    Print
                  </button>
                  <button className="text-purple-600 hover:text-purple-900 dark:text-purple-400 dark:hover:text-purple-300 font-medium">
                    View
                  </button>
                </div>
              )
            }
          ]}
          data={tableData}
        />
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900">
              <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Reports</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">3</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 dark:bg-green-900">
              <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Completed</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">2</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-yellow-100 dark:bg-yellow-900">
              <svg className="w-6 h-6 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">1</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-purple-100 dark:bg-purple-900">
              <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Today</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">1</p>
            </div>
          </div>
        </div>
      </div>

      {/* Reference Limits Information */}
      <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow p-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Reference Limits Information
        </h3>
        <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <p>* REFERENCE LIMITS MENTIONED HEREIN ARE IN</p>
          <p>ACCORDANCE WITH THE LITERATURE PRESCRIBED</p>
          <p>FOR AUTOMATED ANALYZER BUT THE RESULTS PROVIDED ALONG</p>
          <p>WITH MEDICAL EXAMINATION BY QUALIFIED</p>
          <p>PHYSICIAN WILL HELP IN PROPER DIAGNOSIS</p>
        </div>
      </div>
    </div>
  );
}