 'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';

const AddAbdomenReportModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    refNo: '',
    reportDate: '',
    testDate: '',
    age: '',
    ageUnit: 'YEARS',
    gender: 'Male',
    patientName: '',
    patientId: '',
    testName: 'WHOLE ABDOMEN - MALE',
    deliveredTo: '',
    bedNo: '',
    referringDoctor: '',
    collectionDate: '',
    deliveryDate: '',
    againstBillNo: '',
    client: '',
    // Liver measurements
    liverFindings: '',
    // Portal Vein
    portalVeinDiameter: '',
    // Common Bile Duct
    commonBileDuctFindings: '',
    // Spleen
    spleenFindings: '',
    // Gall Bladder
    gallBladderFindings: '',
    gallBladderDiameter: '',
    // Pancreas
    pancreasFindings: '',
    // Kidneys measurements
    rightKidneyLength: '',
    rightKidneyWidth: '',
    leftKidneyLength: '',
    leftKidneyWidth: '',
    kidneysFindings: '',
    // Ureters
    uretersFindings: '',
    // Prostate measurements
    prostateLength: '',
    prostateAP: '',
    prostateFindings: '',
    // Peritonium
    peritoniumFindings: '',
    // Retroperitonium
    retroperitoniumFindings: '',
    // Lower Pleural Space
    lowerPleuralSpaceFindings: '',
    // Urinary Bladder
    urinaryBladderFindings: '',
    // Additional Fields
    inCharge: '',
    biochemist: '',
    sampleCollectedAtLab: false,
    impression: '',
    notes: '',
    printHeader: 'WHOLE ABDOMEN - MALE'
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
      title={initialData ? 'Edit Whole Abdomen Report' : 'Add New Whole Abdomen Report'}
    >
      <div className="space-y-6 max-h-[80vh] overflow-y-auto p-1">
        {/* Patient and Report Info */}
        <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Patient Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                I.D. No. *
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
                Against Bill No.
              </label>
              <input
                type="text"
                value={formData.againstBillNo}
                onChange={e => handleInputChange('againstBillNo', e.target.value)}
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
                Patient Name *
              </label>
              <input
                type="text"
                value={formData.patientName}
                onChange={e => handleInputChange('patientName', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="JOHN DOE"
                required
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
                  placeholder="45"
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
                Doctor In-Charge
              </label>
              <input
                type="text"
                value={formData.referringDoctor}
                onChange={e => handleInputChange('referringDoctor', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="DR. SMITH"
              />
            </div>
          </div>
        </div>

        {/* Organ Findings */}
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Organ Findings</h3>
          
          {/* Liver */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              LIVER
            </label>
            <textarea
              value={formData.liverFindings}
              onChange={e => handleInputChange('liverFindings', e.target.value)}
              rows="3"
              className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Liver findings and measurements..."
            />
          </div>

          {/* Portal Vein */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              PORTAL VEIN (cm. in diameter)
            </label>
            <input
              type="text"
              value={formData.portalVeinDiameter}
              onChange={e => handleInputChange('portalVeinDiameter', e.target.value)}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="1.2 cm"
            />
          </div>

          {/* Common Bile Duct */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              COMMON BILE DUCT
            </label>
            <textarea
              value={formData.commonBileDuctFindings}
              onChange={e => handleInputChange('commonBileDuctFindings', e.target.value)}
              rows="2"
              className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Common bile duct findings..."
            />
          </div>

          {/* Spleen */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              SPLEEN
            </label>
            <textarea
              value={formData.spleenFindings}
              onChange={e => handleInputChange('spleenFindings', e.target.value)}
              rows="2"
              className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Spleen findings..."
            />
          </div>

          {/* Gall Bladder */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              GALL BLADDER
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <textarea
                value={formData.gallBladderFindings}
                onChange={e => handleInputChange('gallBladderFindings', e.target.value)}
                rows="2"
                className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Gall bladder findings..."
              />
              <input
                type="text"
                value={formData.gallBladderDiameter}
                onChange={e => handleInputChange('gallBladderDiameter', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="cm. in diameter"
              />
            </div>
          </div>

          {/* Pancreas */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              PANCREAS
            </label>
            <textarea
              value={formData.pancreasFindings}
              onChange={e => handleInputChange('pancreasFindings', e.target.value)}
              rows="2"
              className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Pancreas findings..."
            />
          </div>
        </div>

        {/* Kidneys and Measurements */}
        <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">KIDNEYS</h3>
          
          {/* Kidney Measurements */}
          <div className="mb-4">
            <h4 className="text-md font-medium text-gray-700 dark:text-gray-300 mb-3">Measurements</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">Right Kidney (RK)</label>
                <div className="flex space-x-2">
                  <div className="flex-1">
                    <label className="block text-xs text-gray-500 dark:text-gray-500">Length (L)</label>
                    <input
                      type="text"
                      value={formData.rightKidneyLength}
                      onChange={e => handleInputChange('rightKidneyLength', e.target.value)}
                      className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                      placeholder="cm"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs text-gray-500 dark:text-gray-500">Width (W)</label>
                    <input
                      type="text"
                      value={formData.rightKidneyWidth}
                      onChange={e => handleInputChange('rightKidneyWidth', e.target.value)}
                      className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                      placeholder="cm"
                    />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">Left Kidney (LK)</label>
                <div className="flex space-x-2">
                  <div className="flex-1">
                    <label className="block text-xs text-gray-500 dark:text-gray-500">Length (L)</label>
                    <input
                      type="text"
                      value={formData.leftKidneyLength}
                      onChange={e => handleInputChange('leftKidneyLength', e.target.value)}
                      className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                      placeholder="cm"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs text-gray-500 dark:text-gray-500">Width (W)</label>
                    <input
                      type="text"
                      value={formData.leftKidneyWidth}
                      onChange={e => handleInputChange('leftKidneyWidth', e.target.value)}
                      className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                      placeholder="cm"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Kidneys Findings */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Kidneys Findings
            </label>
            <textarea
              value={formData.kidneysFindings}
              onChange={e => handleInputChange('kidneysFindings', e.target.value)}
              rows="3"
              className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Kidneys findings and observations..."
            />
          </div>

          {/* Ureters */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              URETERS
            </label>
            <textarea
              value={formData.uretersFindings}
              onChange={e => handleInputChange('uretersFindings', e.target.value)}
              rows="2"
              className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Ureters findings..."
            />
          </div>
        </div>

        {/* Prostate and Other Organs */}
        <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Additional Organs</h3>
          
          {/* Prostate */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              PROSTATE
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-500">Length (L)</label>
                <input
                  type="text"
                  value={formData.prostateLength}
                  onChange={e => handleInputChange('prostateLength', e.target.value)}
                  className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                  placeholder="cm"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-500">A.P (Antero-Posterior)</label>
                <input
                  type="text"
                  value={formData.prostateAP}
                  onChange={e => handleInputChange('prostateAP', e.target.value)}
                  className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                  placeholder="cm"
                />
              </div>
            </div>
            <textarea
              value={formData.prostateFindings}
              onChange={e => handleInputChange('prostateFindings', e.target.value)}
              rows="2"
              className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Prostate findings..."
            />
          </div>

          {/* Peritonium */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              PERITONIUM
            </label>
            <textarea
              value={formData.peritoniumFindings}
              onChange={e => handleInputChange('peritoniumFindings', e.target.value)}
              rows="2"
              className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Peritonium findings..."
            />
          </div>

          {/* Retroperitonium */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              RETROPERITONIUM
            </label>
            <textarea
              value={formData.retroperitoniumFindings}
              onChange={e => handleInputChange('retroperitoniumFindings', e.target.value)}
              rows="2"
              className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Retroperitonium findings..."
            />
          </div>

          {/* Lower Pleural Space */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              LOWER PLEURAL SPACE
            </label>
            <textarea
              value={formData.lowerPleuralSpaceFindings}
              onChange={e => handleInputChange('lowerPleuralSpaceFindings', e.target.value)}
              rows="2"
              className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Lower pleural space findings..."
            />
          </div>

          {/* Urinary Bladder */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              URINARY BLADDER
            </label>
            <textarea
              value={formData.urinaryBladderFindings}
              onChange={e => handleInputChange('urinaryBladderFindings', e.target.value)}
              rows="2"
              className="block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Urinary bladder findings..."
            />
          </div>
        </div>

        {/* Additional Information */}
        <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Additional Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                In Charge / Radiologist
              </label>
              <input
                type="text"
                value={formData.inCharge}
                onChange={e => handleInputChange('inCharge', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="DR. RADIOLOGIST"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Technician
              </label>
              <input
                type="text"
                value={formData.biochemist}
                onChange={e => handleInputChange('biochemist', e.target.value)}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
                placeholder="Technician Name"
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
              <span className="text-sm text-gray-700 dark:text-gray-300">Examination Done at Lab</span>
            </label>
          </div>
        </div>

        {/* Impression and Notes */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              IMPRESSION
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

export default function WholeAbdomenMaleReportsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingData, setEditingData] = useState(null);

  const handleAddClick = () => {
    setEditingData(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (data) => {
    setEditingData({
      refNo: data.refNo,
      collectionDate: data.collectionDate === '07/08/2025' ? '2025-08-07' : '2025-08-06',
      deliveryDate: data.deliveryDate === '07/08/2025' ? '2025-08-07' : '2025-08-06',
      age: data.age,
      ageUnit: 'YEARS',
      gender: 'Male',
      patientName: data.patientName,
      patientId: data.patientId || '25260SH000140',
      testName: 'WHOLE ABDOMEN - MALE',
      bedNo: data.bedNo || 'OPD',
      referringDoctor: data.referringDoctor || 'DR. SMITH',
      againstBillNo: '123456',
      client: 'Hospital',
      // Sample findings
      liverFindings: 'Liver appears normal in size, shape and echo pattern. No focal lesions seen.',
      portalVeinDiameter: '1.2',
      commonBileDuctFindings: 'Normal caliber, no dilatation.',
      spleenFindings: 'Normal size and echo pattern.',
      gallBladderFindings: 'Normal wall thickness, no stones or sludge.',
      gallBladderDiameter: '3.2',
      pancreasFindings: 'Normal echo pattern, no focal lesions.',
      rightKidneyLength: '10.5',
      rightKidneyWidth: '4.2',
      leftKidneyLength: '10.8',
      leftKidneyWidth: '4.1',
      kidneysFindings: 'Both kidneys normal in size, shape and echo pattern. No hydronephrosis.',
      uretersFindings: 'Not dilated.',
      prostateLength: '4.2',
      prostateAP: '3.1',
      prostateFindings: 'Normal size and echo pattern.',
      peritoniumFindings: 'No free fluid.',
      retroperitoniumFindings: 'No abnormal masses.',
      lowerPleuralSpaceFindings: 'Clear.',
      urinaryBladderFindings: 'Normal wall thickness, adequate filling.',
      impression: 'Normal ultrasound study of whole abdomen. All organs appear normal.',
      notes: ''
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (data) => {
    console.log('Submitted whole abdomen data:', data);
    toast.success('Whole abdomen report saved successfully!');
    setIsModalOpen(false);
  };

  const handleDelete = (refNo) => {
    if (window.confirm('Are you sure you want to delete this whole abdomen report?')) {
      console.log('Deleting whole abdomen report:', refNo);
      toast.success('Whole abdomen report deleted successfully!');
    }
  };

  const tableData = [
    {
      id: 1,
      refNo: '25260/000512',
      collectionDate: '07/08/2025',
      deliveryDate: '07/08/2025',
      patientName: 'RAJESH KUMAR',
      testName: 'WHOLE ABDOMEN - MALE',
      age: '45',
      gender: 'Male',
      bedNo: 'OPD',
      referringDoctor: 'DR. SHARMA',
      status: 'Completed'
    },
    {
      id: 2,
      refNo: '25259/000511',
      collectionDate: '06/08/2025',
      deliveryDate: '06/08/2025',
      patientName: 'AMIT SINGH',
      testName: 'WHOLE ABDOMEN - MALE',
      age: '38',
      gender: 'Male',
      bedNo: '301',
      referringDoctor: 'DR. PATEL',
      status: 'Pending'
    },
    {
      id: 3,
      refNo: '25258/000510',
      collectionDate: '05/08/2025',
      deliveryDate: '05/08/2025',
      patientName: 'SURESH GUPTA',
      testName: 'WHOLE ABDOMEN - MALE',
      age: '50',
      gender: 'Male',
      bedNo: '302',
      referringDoctor: 'DR. MEHTA',
      status: 'Completed'
    }
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Whole Abdomen - Male Reports
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage whole abdomen ultrasound reports for male patients
          </p>
        </div>
        <Button onClick={handleAddClick} className="bg-blue-600 hover:bg-blue-700">
          Add Abdomen Report
        </Button>
      </div>

      <AddAbdomenReportModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingData}
      />

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <Table
          columns={[
            { key: 'refNo', label: 'I.D. No.' },
            { key: 'collectionDate', label: 'Collection Date' },
            { key: 'deliveryDate', label: 'Delivery Date' },
            { key: 'patientName', label: 'Patient Name' },
            { key: 'testName', label: 'Test Name' },
            { key: 'age', label: 'Age' },
            { key: 'bedNo', label: 'Bed No.' },
            { key: 'referringDoctor', label: 'Doctor' },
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Today</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">1</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow mt-6 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            onClick={handleAddClick}
            className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <div className="text-center">
              <svg className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <p className="text-sm font-medium text-gray-900 dark:text-white">New Report</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Add new abdomen report</p>
            </div>
          </button>
          
          <button className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <div className="text-center">
              <svg className="w-8 h-8 text-green-600 dark:text-green-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Print Reports</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Batch print reports</p>
            </div>
          </button>
          
          <button className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <div className="text-center">
              <svg className="w-8 h-8 text-purple-600 dark:text-purple-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Export Data</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Export to CSV/PDF</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}