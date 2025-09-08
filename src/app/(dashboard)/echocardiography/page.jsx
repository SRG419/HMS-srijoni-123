 'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';

const AddEchoReportModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    refNo: '',
    reportDate: '',
    testDate: '',
    age: '',
    ageUnit: 'YEARS',
    gender: 'Male',
    patientName: '',
    patientId: '',
    testName: 'REPORT OF ECHOCARDIOGRAPHY',
    deliveredTo: '',
    bedNo: '',
    referringDoctor: '',
    // M Mode Data
    aorticRootDiameter: '',
    aorticRootRange: '',
    leftAtrialDiameter: '',
    leftAtrialRange: '2.0 - 4.0 cm',
    rvInternalDiameter: '',
    rvInternalRange: '0.6 - 2.3 cm',
    lvSeptalThickness: '',
    lvSeptalRange: '0.60 - 1.10cm',
    lvInternalDiameter: '',
    lvInternalRange: '3.50 - 5.60 cm',
    postWallThickness: '',
    postWallRange: '0.60 - 1.10 cm',
    // Color Doppler
    colorDopplerFindings: '',
    // Structure Findings
    mitralStructure: '',
    mitralFlowVelocity: '',
    mitralPressureGradient: '',
    mitralRegurgitation: '',
    tricuspidStructure: '',
    tricuspidFlowVelocity: '',
    tricuspidPressureGradient: '',
    tricuspidRegurgitation: '',
    aorticStructure: '',
    aorticFlowVelocity: '',
    aorticPressureGradient: '',
    aorticRegurgitation: '',
    pulmonaryStructure: '',
    pulmonaryFlowVelocity: '',
    pulmonaryPressureGradient: '',
    pulmonaryRegurgitation: '',
    // Additional Fields
    inCharge: '',
    biochemist: '',
    sampleCollectedAtLab: false,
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

  return (
    <AddModal
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      title={initialData ? 'Edit Echocardiography Report' : 'Add New Echocardiography Report'}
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
                placeholder="25260/000512"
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
                placeholder="MALINA CHOWDHURY"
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
                placeholder="25260SH000140"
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
                  placeholder="32"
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
                placeholder="205"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Referring Doctor
              </label>
              <input
                type="text"
                value={formData.referringDoctor}
                onChange={e => handleInputChange('referringDoctor', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="DR CHAYAN ROY"
              />
            </div>
          </div>
        </div>

        {/* M Mode Data */}
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">M MODE DATA</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-700 uppercase bg-gray-200 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-4 py-2">Parameter</th>
                  <th scope="col" className="px-4 py-2">Test Value</th>
                  <th scope="col" className="px-4 py-2">Normal Range</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id: 'aorticRoot', label: 'Aortic root diameter', value: formData.aorticRootDiameter, range: formData.aorticRootRange, placeholder: '2.71', options: ['2.0 - 4.0 cm', '1.8 - 3.8 cm'] },
                  { id: 'leftAtrial', label: 'Left atrial diameter', value: formData.leftAtrialDiameter, range: formData.leftAtrialRange, placeholder: '3.9', options: ['2.0 - 4.0 cm', '1.8 - 3.8 cm'] },
                  { id: 'rvInternal', label: 'RV internal diameter', value: formData.rvInternalDiameter, range: formData.rvInternalRange, placeholder: '2.11', options: ['0.6 - 2.3 cm', '0.5 - 2.1 cm'] },
                  { id: 'lvSeptal', label: 'LV septal thickness (diastole)', value: formData.lvSeptalThickness, range: formData.lvSeptalRange, placeholder: '1.3', options: ['0.60 - 1.10cm', '0.50 - 1.00cm'] },
                  { id: 'lvInternal', label: 'LV internal diameter (diastole)', value: formData.lvInternalDiameter, range: formData.lvInternalRange, placeholder: '3.67', options: ['3.50 - 5.60 cm', '3.30 - 5.40 cm'] },
                  { id: 'postWall', label: 'Post wall thickness (diastole)', value: formData.postWallThickness, range: formData.postWallRange, placeholder: '1.3', options: ['0.60 - 1.10 cm', '0.50 - 1.00 cm'] },
                ].map(param => (
                  <tr key={param.id} className="border-b dark:border-gray-700">
                    <td className="px-4 py-2 text-sm text-gray-700 dark:text-gray-300">{param.label}</td>
                    <td className="px-4 py-2">
                      <input
                        type="text"
                        value={param.value}
                        onChange={e => handleInputChange(`${param.id}Diameter`, e.target.value)}
                        className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                        placeholder={param.placeholder}
                      />
                    </td>
                    <td className="px-4 py-2">
                      <select
                        value={param.range}
                        onChange={e => handleInputChange(`${param.id}Range`, e.target.value)}
                        className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                      >
                        {param.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Color Doppler */}
        <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Color Doppler Findings</h3>
          <textarea
            value={formData.colorDopplerFindings}
            onChange={e => handleInputChange('colorDopplerFindings', e.target.value)}
            rows="4"
            className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            placeholder="Enter color doppler findings..."
          />
        </div>

        {/* Structure Findings */}
        <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Structure Findings</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center text-sm font-medium text-gray-700 dark:text-gray-300">
              <div>Structure</div>
              <div>Flow Velocity (cm/sec)</div>
              <div>Pressure Gradient (mm Hg)</div>
              <div>Regurgitation (Grade)</div>
            </div>
            
            {/* Mitral */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              <label className="text-sm text-gray-700 dark:text-gray-300">MITRAL</label>
              <input
                type="text"
                value={formData.mitralFlowVelocity}
                onChange={e => handleInputChange('mitralFlowVelocity', e.target.value)}
                className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              />
              <input
                type="text"
                value={formData.mitralPressureGradient}
                onChange={e => handleInputChange('mitralPressureGradient', e.target.value)}
                className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              />
              <select
                value={formData.mitralRegurgitation}
                onChange={e => handleInputChange('mitralRegurgitation', e.target.value)}
                className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              >
                <option value="">Select Grade</option>
                <option value="Grade I">Grade I</option>
                <option value="Grade II">Grade II</option>
                <option value="Grade III">Grade III</option>
                <option value="Grade IV">Grade IV</option>
              </select>
            </div>

            {/* Tricuspid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              <label className="text-sm text-gray-700 dark:text-gray-300">TRICUSPID</label>
              <input
                type="text"
                value={formData.tricuspidFlowVelocity}
                onChange={e => handleInputChange('tricuspidFlowVelocity', e.target.value)}
                className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              />
              <input
                type="text"
                value={formData.tricuspidPressureGradient}
                onChange={e => handleInputChange('tricuspidPressureGradient', e.target.value)}
                className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              />
              <select
                value={formData.tricuspidRegurgitation}
                onChange={e => handleInputChange('tricuspidRegurgitation', e.target.value)}
                className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              >
                <option value="">Select Grade</option>
                <option value="Grade I">Grade I</option>
                <option value="Grade II">Grade II</option>
                <option value="Grade III">Grade III</option>
                <option value="Grade IV">Grade IV</option>
              </select>
            </div>

            {/* Aortic */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              <label className="text-sm text-gray-700 dark:text-gray-300">AORTIC</label>
              <input
                type="text"
                value={formData.aorticFlowVelocity}
                onChange={e => handleInputChange('aorticFlowVelocity', e.target.value)}
                className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              />
              <input
                type="text"
                value={formData.aorticPressureGradient}
                onChange={e => handleInputChange('aorticPressureGradient', e.target.value)}
                className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              />
              <select
                value={formData.aorticRegurgitation}
                onChange={e => handleInputChange('aorticRegurgitation', e.target.value)}
                className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              >
                <option value="">Select Grade</option>
                <option value="Grade I">Grade I</option>
                <option value="Grade II">Grade II</option>
                <option value="Grade III">Grade III</option>
                <option value="Grade IV">Grade IV</option>
              </select>
            </div>

            {/* Pulmonary */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              <label className="text-sm text-gray-700 dark:text-gray-300">PULMONARY</label>
              <input
                type="text"
                value={formData.pulmonaryFlowVelocity}
                onChange={e => handleInputChange('pulmonaryFlowVelocity', e.target.value)}
                className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              />
              <input
                type="text"
                value={formData.pulmonaryPressureGradient}
                onChange={e => handleInputChange('pulmonaryPressureGradient', e.target.value)}
                className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              />
              <select
                value={formData.pulmonaryRegurgitation}
                onChange={e => handleInputChange('pulmonaryRegurgitation', e.target.value)}
                className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              >
                <option value="">Select Grade</option>
                <option value="Grade I">Grade I</option>
                <option value="Grade II">Grade II</option>
                <option value="Grade III">Grade III</option>
                <option value="Grade IV">Grade IV</option>
              </select>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Additional Information</h3>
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
                placeholder="DR. SMITH"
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
              />
            </div>
          </div>
          <div className="mt-4">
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

        {/* Impression and Notes */}
        <div className="space-y-4">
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

export default function EchocardiographyReportsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingData, setEditingData] = useState(null);

  const handleAddClick = () => {
    setEditingData(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (data) => {
    setEditingData({
      refNo: data.refNo,
      reportDate: data.reportDate === '07/08/2025' ? '2025-08-07' : '2025-08-06',
      testDate: '2025-08-06',
      age: data.age,
      ageUnit: 'YEARS',
      gender: data.gender,
      patientName: data.patientName,
      patientId: '25260SH000140',
      testName: 'REPORT OF ECHOCARDIOGRAPHY',
      deliveredTo: '',
      bedNo: data.bedNo || '205',
      referringDoctor: 'DR CHAYAN ROY',
      // M Mode Data
      aorticRootDiameter: '2.71',
      aorticRootRange: '2.0 - 4.0 cm',
      leftAtrialDiameter: '3.9',
      leftAtrialRange: '2.0 - 4.0 cm',
      rvInternalDiameter: '2.11',
      rvInternalRange: '0.6 - 2.3 cm',
      lvSeptalThickness: '1.3',
      lvSeptalRange: '0.60 - 1.10cm',
      lvInternalDiameter: '3.67',
      lvInternalRange: '3.50 - 5.60 cm',
      postWallThickness: '1.3',
      postWallRange: '0.60 - 1.10 cm',
      colorDopplerFindings: 'Normal flow patterns observed across all valves.',
      impression: 'Normal echocardiographic study. All parameters within normal limits.',
      notes: ''
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (data) => {
    console.log('Submitted echocardiography data:', data);
    toast.success('Echocardiography report saved successfully!');
    setIsModalOpen(false);
  };

  const handleDelete = (refNo) => {
    if (window.confirm('Are you sure you want to delete this echocardiography report?')) {
      console.log('Deleting echocardiography report:', refNo);
      toast.success('Echocardiography report deleted successfully!');
    }
  };

  const tableData = [
    {
      id: 1,
      refNo: '25260/000512',
      reportDate: '07/08/2025',
      patientName: 'MALINA CHOWDHURY',
      testName: 'ECHOCARDIOGRAPHY',
      age: '32',
      gender: 'Female',
      bedNo: '205',
      status: 'Completed'
    },
    {
      id: 2,
      refNo: '25259/000511',
      reportDate: '06/08/2025',
      patientName: 'RAJESH KUMAR',
      testName: 'ECHOCARDIOGRAPHY',
      age: '45',
      gender: 'Male',
      bedNo: 'OPD',
      status: 'Pending'
    },
    {
      id: 3,
      refNo: '25258/000510',
      reportDate: '05/08/2025',
      patientName: 'PRIYA SHARMA',
      testName: 'ECHOCARDIOGRAPHY',
      age: '28',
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
            Echocardiography Reports
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage echocardiography test reports and patient data
          </p>
        </div>
        <Button onClick={handleAddClick} className="bg-blue-600 hover:bg-blue-700">
          Add Echocardiography Report
        </Button>
      </div>

      <AddEchoReportModal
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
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
    </div>
  );
}