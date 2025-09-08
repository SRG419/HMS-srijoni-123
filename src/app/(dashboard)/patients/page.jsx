'use client';

import { useState } from 'react';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';
import toast from 'react-hot-toast';

const AddPatientModal = ({ isOpen, onClose, onSubmit, initialData = null, doctors = [] }) => {
  const [formData, setFormData] = useState(initialData || {
    patientName: '',
    patientAccount: '',
    address: '',
    phoneNo: '',
    passportNo: '',
    age: '',
    religion: '',
    country: '',
    guardian: '',
    relation: '',
    guardianAddress: '',
    guardianPassport: '',
    tpaRsby: '',
    corporatePatient: false,
    billNo: '',
    admissionDate: '',
    dischargeDate: '',
    transferDate: '',
    discOnRiskBond: '',
    expiredDate: '',
    caseDetails: '',
    referredDoc: '',
    doctorInCharge1: '',
    doctorInCharge2: '',
    doctorInCharge3: '',
    estimatePackageAmount: '',
    estimateDoctorAmount: '',
    bpl: '',
    status: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <AddModal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Patient' : 'Add New Patient'}
      onSubmit={handleSubmit}
    >
      <form className="space-y-4 max-h-96 overflow-y-auto">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Patient Details</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Patient Name</label>
            <input
              type="text"
              value={formData.patientName}
              onChange={e => setFormData({ ...formData, patientName: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Patient Account</label>
            <input
              type="text"
              value={formData.patientAccount}
              onChange={e => setFormData({ ...formData, patientAccount: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Address</label>
            <input
              type="text"
              value={formData.address}
              onChange={e => setFormData({ ...formData, address: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Phone No.</label>
            <input
              type="tel"
              value={formData.phoneNo}
              onChange={e => setFormData({ ...formData, phoneNo: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Passport No.</label>
            <input
              type="text"
              value={formData.passportNo}
              onChange={e => setFormData({ ...formData, passportNo: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Age</label>
            <input
              type="number"
              value={formData.age}
              onChange={e => setFormData({ ...formData, age: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Religion</label>
            <input
              type="text"
              value={formData.religion}
              onChange={e => setFormData({ ...formData, religion: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Country</label>
            <input
              type="text"
              value={formData.country}
              onChange={e => setFormData({ ...formData, country: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Guardian</label>
            <input
              type="text"
              value={formData.guardian}
              onChange={e => setFormData({ ...formData, guardian: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Relation</label>
            <input
              type="text"
              value={formData.relation}
              onChange={e => setFormData({ ...formData, relation: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Guardian Address</label>
            <input
              type="text"
              value={formData.guardianAddress}
              onChange={e => setFormData({ ...formData, guardianAddress: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Guardian Passport</label>
            <input
              type="text"
              value={formData.guardianPassport}
              onChange={e => setFormData({ ...formData, guardianPassport: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">TPA/RSBY</label>
            <select
              value={formData.tpaRsby}
              onChange={e => setFormData({ ...formData, tpaRsby: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            >
              <option value="">Select</option>
              <option value="TPA">TPA</option>
              <option value="RSBY">RSBY</option>
            </select>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              checked={formData.corporatePatient}
              onChange={e => setFormData({ ...formData, corporatePatient: e.target.checked })}
              className="rounded border-gray-300 text-indigo-600 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
            />
            <label className="ml-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Corporate Patient?</label>
          </div>
        </div>

        <h2 className="text-lg font-semibold text-gray-900 dark:text-white pt-4">Admission Form</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Bill No</label>
            <input
              type="text"
              value={formData.billNo}
              onChange={e => setFormData({ ...formData, billNo: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Admission Date</label>
            <input
              type="date"
              value={formData.admissionDate}
              onChange={e => setFormData({ ...formData, admissionDate: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Discharge Date</label>
            <input
              type="date"
              value={formData.dischargeDate}
              onChange={e => setFormData({ ...formData, dischargeDate: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Transfer Date</label>
            <input
              type="date"
              value={formData.transferDate}
              onChange={e => setFormData({ ...formData, transferDate: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Disc. on risk bond</label>
            <input
              type="text"
              value={formData.discOnRiskBond}
              onChange={e => setFormData({ ...formData, discOnRiskBond: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Expired Date</label>
            <input
              type="date"
              value={formData.expiredDate}
              onChange={e => setFormData({ ...formData, expiredDate: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Case Details
            </label>
            <textarea
              value={formData.caseDetails}
              onChange={e => setFormData({ ...formData, caseDetails: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              rows="3"
              placeholder="Describe the case details"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Referred Doctor
            </label>
            <input
              type="text"
              value={formData.referredDoc}
              onChange={e => setFormData({ ...formData, referredDoc: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="Name of referring doctor"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Doctor in Charge (1)
            </label>
            <select
              value={formData.doctorInCharge1}
              onChange={e => setFormData({ ...formData, doctorInCharge1: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            >
              <option value="">Select primary doctor</option>
              {doctors.map(doctor => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.name} - {doctor.specialty}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Doctor in Charge (2)
            </label>
            <select
              value={formData.doctorInCharge2}
              onChange={e => setFormData({ ...formData, doctorInCharge2: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            >
              <option value="">Select secondary doctor (optional)</option>
              {doctors.map(doctor => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.name} - {doctor.specialty}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Doctor in Charge (3)
            </label>
            <select
              value={formData.doctorInCharge3}
              onChange={e => setFormData({ ...formData, doctorInCharge3: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            >
              <option value="">Select tertiary doctor (optional)</option>
              {doctors.map(doctor => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.name} - {doctor.specialty}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Estimate Package Amount ($)
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.estimatePackageAmount}
              onChange={e => setFormData({ ...formData, estimatePackageAmount: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="0.00"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Estimate Doctor Amount ($)
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.estimateDoctorAmount}
              onChange={e => setFormData({ ...formData, estimateDoctorAmount: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              placeholder="0.00"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              BPL (Below Poverty Line)
            </label>
            <select
              value={formData.bpl}
              onChange={e => setFormData({ ...formData, bpl: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            >
              <option value="">Select BPL status</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Status
            </label>
            <select
              value={formData.status}
              onChange={e => setFormData({ ...formData, status: e.target.value })}
              className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
            >
              <option value="">Select status</option>
              <option value="Active">Active</option>
              <option value="Discharged">Discharged</option>
              <option value="Transferred">Transferred</option>
              <option value="Expired">Expired</option>
            </select>
          </div>
        </div>
      </form>
    </AddModal>
  );
};

export default function PatientsPage() {
  const [patients, setPatients] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  const [doctors, setDoctors] = useState([
    { id: 'doc1', name: 'Dr. John Doe', specialty: 'Cardiologist' },
    { id: 'doc2', name: 'Dr. Jane Smith', specialty: 'Neurologist' },
  ]);

  const handleSubmit = (formData) => {
    if (editingPatient) {
      // Update existing patient
      setPatients(patients.map(p =>
        p.id === editingPatient.id
          ? { ...p, ...formData }
          : p
      ));
      toast.success('Patient updated successfully');
    } else {
      // Add new patient
      const newPatient = {
        id: `P${(patients.length + 1).toString().padStart(3, '0')}`,
        ...formData
      };
      setPatients([...patients, newPatient]);
      toast.success('Patient added successfully');
    }
    handleCloseModal();
  };

  const handleEdit = (patient) => {
    setEditingPatient(patient);
    setIsModalOpen(true);
  };

  const handleDelete = (patient) => {
    if (confirm('Are you sure you want to delete this patient?')) {
      setPatients(patients.filter(p => p.id !== patient.id));
      toast.success('Patient deleted successfully');
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingPatient(null);
  };

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'patientName', label: 'Patient Name' },
    { key: 'age', label: 'Age' },
    { key: 'phoneNo', label: 'Phone No.' },
    { key: 'guardian', label: 'Guardian' },
    { key: 'admissionDate', label: 'Admission Date' },
    { key: 'billNo', label: 'Bill No.' },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Patients
        </h1>
        <Button onClick={() => setIsModalOpen(true)}>
          Add Patient
        </Button>
      </div>

      <Table
        columns={columns}
        data={patients}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <AddPatientModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        initialData={editingPatient}
        doctors={doctors}
      />
    </div>
  );
}
