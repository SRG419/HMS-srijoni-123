 'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';

 

const AddFluidReportModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    refNo: '',
    reportDate: '',
    testDate: '',
    patientIdNo: '',
    deliveredTo: '',
    age: '',
    gender: 'Male',
    bed: '',
    service: '',
    patientName: '',
    sampleCollectedAtLab: false,
    inCharge: '',
    pathologist: '',
    refDoctor: '',
    printHeader: false,
    // Physical Examination
    physicalExam: {
      appearance: '',
      color: '',
      consistency: '',
      volume: '',
      odor: '',
      transparency: '',
      specificGravity: '',
      ph: ''
    },
    // Biochemical Examination
    biochemicalExam: {
      protein: '',
      glucose: '',
      ldh: '',
      cholesterol: '',
      triglycerides: '',
      urea: '',
      creatinine: '',
      bilirubin: ''
    },
    // Microscopical Examination
    microscopicalExam: {
      rbcCount: '',
      wbcCount: '',
      neutrophils: '',
      lymphocytes: '',
      eosinophils: '',
      epithelialCells: '',
      bacteria: '',
      crystals: '',
      casts: '',
      others: ''
    },
    notes: ''
  });

  const handleInputChange = (field, value) => {
    if (field.includes('.')) {
      const [category, subField] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [category]: {
          ...prev[category],
          [subField]: value
        }
      }));
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg w-full max-w-6xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              {initialData ? 'Edit Fluid Report' : 'Add New Fluid Report'}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Header Information */}
            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Report Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Ref. No.
                  </label>
                  <input
                    type="text"
                    value={formData.refNo}
                    onChange={e => handleInputChange('refNo', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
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
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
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
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
              </div>
            </div>

            {/* Patient Information */}
            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Patient Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Patient ID No.
                  </label>
                  <input
                    type="text"
                    value={formData.patientIdNo}
                    onChange={e => handleInputChange('patientIdNo', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Patient Name
                  </label>
                  <input
                    type="text"
                    value={formData.patientName}
                    onChange={e => handleInputChange('patientName', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                    required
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
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Gender
                  </label>
                  <div className="flex space-x-4 mt-1">
                    {['Male', 'Female', 'Children', 'Baby'].map(option => (
                      <label key={option} className="flex items-center">
                        <input
                          type="radio"
                          name="gender"
                          value={option}
                          checked={formData.gender === option}
                          onChange={e => handleInputChange('gender', e.target.value)}
                          className="mr-2"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Bed
                  </label>
                  <input
                    type="text"
                    value={formData.bed}
                    onChange={e => handleInputChange('bed', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Service
                  </label>
                  <input
                    type="text"
                    value={formData.service}
                    onChange={e => handleInputChange('service', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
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
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="sampleCollected"
                    checked={formData.sampleCollectedAtLab}
                    onChange={e => handleInputChange('sampleCollectedAtLab', e.target.checked)}
                    className="mr-2"
                  />
                  <label htmlFor="sampleCollected" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Sample Collected at Lab
                  </label>
                </div>
              </div>
            </div>

            {/* Physical Examination */}
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <h3 className="text-lg font-medium text-blue-900 dark:text-blue-100 mb-4">Physical Examination</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Appearance
                  </label>
                  <input
                    type="text"
                    value={formData.physicalExam.appearance}
                    onChange={e => handleInputChange('physicalExam.appearance', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                    placeholder="Clear, Turbid, etc."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Color
                  </label>
                  <input
                    type="text"
                    value={formData.physicalExam.color}
                    onChange={e => handleInputChange('physicalExam.color', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                    placeholder="Pale Yellow, Red, etc."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Consistency
                  </label>
                  <input
                    type="text"
                    value={formData.physicalExam.consistency}
                    onChange={e => handleInputChange('physicalExam.consistency', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                    placeholder="Viscous, Thin, etc."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Volume (ml)
                  </label>
                  <input
                    type="text"
                    value={formData.physicalExam.volume}
                    onChange={e => handleInputChange('physicalExam.volume', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Odor
                  </label>
                  <input
                    type="text"
                    value={formData.physicalExam.odor}
                    onChange={e => handleInputChange('physicalExam.odor', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Transparency
                  </label>
                  <input
                    type="text"
                    value={formData.physicalExam.transparency}
                    onChange={e => handleInputChange('physicalExam.transparency', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Specific Gravity
                  </label>
                  <input
                    type="text"
                    value={formData.physicalExam.specificGravity}
                    onChange={e => handleInputChange('physicalExam.specificGravity', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    pH
                  </label>
                  <input
                    type="text"
                    value={formData.physicalExam.ph}
                    onChange={e => handleInputChange('physicalExam.ph', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
              </div>
            </div>

            {/* Biochemical Examination */}
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <h3 className="text-lg font-medium text-green-900 dark:text-green-100 mb-4">Biochemical Examination</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Protein (g/dL)
                  </label>
                  <input
                    type="text"
                    value={formData.biochemicalExam.protein}
                    onChange={e => handleInputChange('biochemicalExam.protein', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Glucose (mg/dL)
                  </label>
                  <input
                    type="text"
                    value={formData.biochemicalExam.glucose}
                    onChange={e => handleInputChange('biochemicalExam.glucose', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    LDH (U/L)
                  </label>
                  <input
                    type="text"
                    value={formData.biochemicalExam.ldh}
                    onChange={e => handleInputChange('biochemicalExam.ldh', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Cholesterol (mg/dL)
                  </label>
                  <input
                    type="text"
                    value={formData.biochemicalExam.cholesterol}
                    onChange={e => handleInputChange('biochemicalExam.cholesterol', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Triglycerides (mg/dL)
                  </label>
                  <input
                    type="text"
                    value={formData.biochemicalExam.triglycerides}
                    onChange={e => handleInputChange('biochemicalExam.triglycerides', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Urea (mg/dL)
                  </label>
                  <input
                    type="text"
                    value={formData.biochemicalExam.urea}
                    onChange={e => handleInputChange('biochemicalExam.urea', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Creatinine (mg/dL)
                  </label>
                  <input
                    type="text"
                    value={formData.biochemicalExam.creatinine}
                    onChange={e => handleInputChange('biochemicalExam.creatinine', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Bilirubin (mg/dL)
                  </label>
                  <input
                    type="text"
                    value={formData.biochemicalExam.bilirubin}
                    onChange={e => handleInputChange('biochemicalExam.bilirubin', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
              </div>
            </div>

            {/* Microscopical Examination */}
            <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
              <h3 className="text-lg font-medium text-purple-900 dark:text-purple-100 mb-4">Microscopical Examination</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    RBC Count (/μL)
                  </label>
                  <input
                    type="text"
                    value={formData.microscopicalExam.rbcCount}
                    onChange={e => handleInputChange('microscopicalExam.rbcCount', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    WBC Count (/μL)
                  </label>
                  <input
                    type="text"
                    value={formData.microscopicalExam.wbcCount}
                    onChange={e => handleInputChange('microscopicalExam.wbcCount', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Neutrophils (%)
                  </label>
                  <input
                    type="text"
                    value={formData.microscopicalExam.neutrophils}
                    onChange={e => handleInputChange('microscopicalExam.neutrophils', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Lymphocytes (%)
                  </label>
                  <input
                    type="text"
                    value={formData.microscopicalExam.lymphocytes}
                    onChange={e => handleInputChange('microscopicalExam.lymphocytes', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Eosinophils (%)
                  </label>
                  <input
                    type="text"
                    value={formData.microscopicalExam.eosinophils}
                    onChange={e => handleInputChange('microscopicalExam.eosinophils', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Epithelial Cells
                  </label>
                  <input
                    type="text"
                    value={formData.microscopicalExam.epithelialCells}
                    onChange={e => handleInputChange('microscopicalExam.epithelialCells', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Bacteria
                  </label>
                  <input
                    type="text"
                    value={formData.microscopicalExam.bacteria}
                    onChange={e => handleInputChange('microscopicalExam.bacteria', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Crystals
                  </label>
                  <input
                    type="text"
                    value={formData.microscopicalExam.crystals}
                    onChange={e => handleInputChange('microscopicalExam.crystals', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Casts
                  </label>
                  <input
                    type="text"
                    value={formData.microscopicalExam.casts}
                    onChange={e => handleInputChange('microscopicalExam.casts', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div className="md:col-span-2 lg:col-span-3">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Others
                  </label>
                  <textarea
                    value={formData.microscopicalExam.others}
                    onChange={e => handleInputChange('microscopicalExam.others', e.target.value)}
                    rows="2"
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                    placeholder="Other findings..."
                  />
                </div>
              </div>
            </div>

            {/* Staff Information */}
            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Staff Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    In Charge/Pathologist
                  </label>
                  <input
                    type="text"
                    value={formData.inCharge}
                    onChange={e => handleInputChange('inCharge', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Pathologist
                  </label>
                  <input
                    type="text"
                    value={formData.pathologist}
                    onChange={e => handleInputChange('pathologist', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Ref. Doctor
                  </label>
                  <input
                    type="text"
                    value={formData.refDoctor}
                    onChange={e => handleInputChange('refDoctor', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                  />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <input
                  type="checkbox"
                  id="printHeader"
                  checked={formData.printHeader}
                  onChange={e => handleInputChange('printHeader', e.target.checked)}
                  className="mr-2"
                />
                <label htmlFor="printHeader" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Print Header
                </label>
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
                rows="4"
                className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm p-2 dark:bg-gray-700"
                placeholder="Any additional observations or notes..."
              />
            </div>

            {/* Form Actions */}
            <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {initialData ? 'Update Report' : 'Save Report'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};



export default function FluidReportsPage() {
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
    console.log('Submitted fluid report data:', data);
    
    // Show success message
    const message = editingData ? 'Fluid report updated successfully!' : 'Fluid report saved successfully!';
    alert(message); // Using alert since we don't have toast imported
    
    setIsModalOpen(false);
    setEditingData(null);
  };

  const handleDelete = (refNo) => {
    if (window.confirm('Are you sure you want to delete this fluid report?')) {
      console.log('Deleting fluid report:', refNo);
      alert('Fluid report deleted successfully!');
    }
  };

  const handlePrint = (refNo) => {
    console.log('Printing fluid report:', refNo);
    alert(`Printing fluid report: ${refNo}`);
  };

  const tableData = [
    {
      id: 1,
      refNo: 'FL25260/000001',
      reportDate: '04/09/2025',
      patientName: 'RAMESH SHARMA',
      fluidType: 'Pleural Fluid',
      appearance: 'Clear',
      proteinLevel: '2.5 g/dL',
      cellCount: '150 /μL',
      status: 'Completed'
    },
    {
      id: 2,
      refNo: 'FL25259/000002',
      reportDate: '03/09/2025',
      patientName: 'SUNITA DEVI',
      fluidType: 'Ascitic Fluid',
      appearance: 'Turbid',
      proteinLevel: '1.2 g/dL',
      cellCount: '800 /μL',
      status: 'Pending'
    },
    {
      id: 3,
      refNo: 'FL25258/000003',
      reportDate: '02/09/2025',
      patientName: 'AMIT KUMAR',
      fluidType: 'CSF',
      appearance: 'Clear',
      proteinLevel: '0.4 g/dL',
      cellCount: '5 /μL',
      status: 'Completed'
    },
    {
      id: 4,
      refNo: 'FL25257/000004',
      reportDate: '01/09/2025',
      patientName: 'PRIYA SINGH',
      fluidType: 'Synovial Fluid',
      appearance: 'Slightly Turbid',
      proteinLevel: '3.8 g/dL',
      cellCount: '1200 /μL',
      status: 'In Progress'
    }
  ];

  const sampleEditData = {
    refNo: 'FL25260/000001',
    reportDate: '2025-09-04',
    testDate: '2025-09-03',
    patientIdNo: 'FL25260/SH/000001',
    deliveredTo: 'Dr. Kumar',
    age: '45',
    gender: 'Male',
    bed: '201',
    service: 'Internal Medicine',
    patientName: 'RAMESH SHARMA',
    sampleCollectedAtLab: true,
    inCharge: 'DR. RAJESH PATHAK',
    pathologist: 'DR. SUNITA VERMA',
    refDoctor: 'DR. AMIT KUMAR',
    printHeader: true,
    physicalExam: {
      appearance: 'Clear',
      color: 'Pale Yellow',
      consistency: 'Thin',
      volume: '50',
      odor: 'None',
      transparency: 'Transparent',
      specificGravity: '1.015',
      ph: '7.4'
    },
    biochemicalExam: {
      protein: '2.5',
      glucose: '80',
      ldh: '150',
      cholesterol: '45',
      triglycerides: '30',
      urea: '25',
      creatinine: '0.8',
      bilirubin: '0.2'
    },
    microscopicalExam: {
      rbcCount: '100',
      wbcCount: '150',
      neutrophils: '70',
      lymphocytes: '25',
      eosinophils: '5',
      epithelialCells: 'Few',
      bacteria: 'None seen',
      crystals: 'None',
      casts: 'None',
      others: 'No abnormal cells detected'
    },
    notes: 'Sample collected under sterile conditions. No complications during procedure.'
  };

  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Fluid Analysis Reports
          </h1>
          <Button onClick={handleAddClick}>
            Add Fluid Report
          </Button>
        </div>

        <AddFluidReportModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleSubmit}
          initialData={editingData}
        />

        <Table
          columns={[
            { key: 'refNo', label: 'Ref No.' },
            { key: 'reportDate', label: 'Report Date' },
            { key: 'patientName', label: 'Patient Name' },
            { key: 'fluidType', label: 'Fluid Type' },
            { key: 'appearance', label: 'Appearance' },
            { key: 'proteinLevel', label: 'Protein Level' },
            { key: 'cellCount', label: 'Cell Count' },
            { 
              key: 'status', 
              label: 'Status',
              render: (row) => (
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  row.status === 'Completed' 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : row.status === 'Pending'
                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                    : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                }`}>
                  {row.status}
                </span>
              )
            },
            { 
              key: 'actions', 
              label: 'Actions', 
              sortable: false,
              render: (row) => (
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEditClick(sampleEditData)}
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
                  <button 
                    onClick={() => handlePrint(row.refNo)}
                    className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300 font-medium"
                  >
                    Print
                  </button>
                </div>
              )
            }
          ]}
          data={tableData}
        />

        {/* Quick Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Total Reports</h3>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-2">
              {tableData.length}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Completed</h3>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">
              {tableData.filter(item => item.status === 'Completed').length}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Pending</h3>
            <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400 mt-2">
              {tableData.filter(item => item.status === 'Pending').length}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">In Progress</h3>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-2">
              {tableData.filter(item => item.status === 'In Progress').length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}