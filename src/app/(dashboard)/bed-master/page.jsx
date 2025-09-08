 'use client';

import { useState } from 'react';
import { Bed, Plus, Edit, Trash2, Search } from 'lucide-react';

// Sample initial bed data
const initialBeds = [
  {
    id: 'B001',
    bedNo: '415A',
    bedCharge: 1500.00,
    bedType: 'AC Cabin',
    category: 'TWIN SHARING (AC)',
    floorName: '4TH FLOOR',
    bedStatus: 'Available',
    serviceCharge: true,
    department: 'General',
    roomNo: '415',
    maxOccupancy: 2,
    amenities: ['AC', 'TV', 'WiFi'],
    description: 'Twin sharing AC cabin with modern amenities'
  },
  {
    id: 'B002',
    bedNo: '301B',
    bedCharge: 800.00,
    bedType: 'General Ward',
    category: 'GENERAL',
    floorName: '3RD FLOOR',
    bedStatus: 'Occupied',
    serviceCharge: false,
    department: 'General',
    roomNo: '301',
    maxOccupancy: 1,
    amenities: ['Fan'],
    description: 'Standard general ward bed'
  },
  {
    id: 'B003',
    bedNo: '501A',
    bedCharge: 3000.00,
    bedType: 'Private Suite',
    category: 'SUITE',
    floorName: '5TH FLOOR',
    bedStatus: 'Maintenance',
    serviceCharge: true,
    department: 'VIP',
    roomNo: '501',
    maxOccupancy: 1,
    amenities: ['AC', 'TV', 'WiFi', 'Refrigerator', 'Sofa'],
    description: 'Luxury private suite with premium amenities'
  }
];

const AddBedModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    bedNo: '',
    bedCharge: '',
    bedType: '',
    category: '',
    floorName: '',
    bedStatus: 'Available',
    serviceCharge: false,
    department: '',
    roomNo: '',
    maxOccupancy: 1,
    amenities: [],
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleAmenityChange = (amenity) => {
    const updatedAmenities = formData.amenities.includes(amenity)
      ? formData.amenities.filter(a => a !== amenity)
      : [...formData.amenities, amenity];
    setFormData({ ...formData, amenities: updatedAmenities });
  };

  const availableAmenities = ['AC', 'TV', 'WiFi', 'Refrigerator', 'Sofa', 'Fan', 'Heater', 'Phone'];
  const bedTypes = ['General Ward', 'AC Cabin', 'Private Suite', 'ICU', 'ICCU', 'HDU', 'Emergency'];
  const categories = ['GENERAL', 'TWIN SHARING (AC)', 'SUITE', 'ICU', 'EMERGENCY'];
  const floors = ['GROUND FLOOR', '1ST FLOOR', '2ND FLOOR', '3RD FLOOR', '4TH FLOOR', '5TH FLOOR'];
  const departments = ['General', 'Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'ICU', 'Emergency', 'VIP'];
  const statuses = ['Available', 'Occupied', 'Maintenance', 'Reserved', 'Out of Service'];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {initialData ? 'Edit Bed' : 'Add New Bed'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            ×
          </button>
        </div>

        <div className="space-y-6">
          {/* Basic Information */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
              Basic Information
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Bed No. *
                </label>
                <input
                  type="text"
                  value={formData.bedNo}
                  onChange={e => setFormData({ ...formData, bedNo: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Room No.
                </label>
                <input
                  type="text"
                  value={formData.roomNo}
                  onChange={e => setFormData({ ...formData, roomNo: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Bed Charge ($) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.bedCharge}
                  onChange={e => setFormData({ ...formData, bedCharge: parseFloat(e.target.value) || '' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Max Occupancy
                </label>
                <input
                  type="number"
                  min="1"
                  value={formData.maxOccupancy}
                  onChange={e => setFormData({ ...formData, maxOccupancy: parseInt(e.target.value) || 1 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Bed Type *
                </label>
                <select
                  value={formData.bedType}
                  onChange={e => setFormData({ ...formData, bedType: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  required
                >
                  <option value="">Select Bed Type</option>
                  {bedTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Floor Name *
                </label>
                <select
                  value={formData.floorName}
                  onChange={e => setFormData({ ...formData, floorName: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  required
                >
                  <option value="">Select Floor</option>
                  {floors.map(floor => (
                    <option key={floor} value={floor}>{floor}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Department
                </label>
                <select
                  value={formData.department}
                  onChange={e => setFormData({ ...formData, department: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                >
                  <option value="">Select Department</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Bed Status
                </label>
                <select
                  value={formData.bedStatus}
                  onChange={e => setFormData({ ...formData, bedStatus: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                >
                  {statuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="serviceCharge"
                  checked={formData.serviceCharge}
                  onChange={e => setFormData({ ...formData, serviceCharge: e.target.checked })}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="serviceCharge" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">
                  Service Charge
                </label>
              </div>
            </div>
          </div>

          {/* Amenities */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
              Amenities
            </h3>
            <div className="grid grid-cols-4 gap-2">
              {availableAmenities.map(amenity => (
                <div key={amenity} className="flex items-center">
                  <input
                    type="checkbox"
                    id={amenity}
                    checked={formData.amenities.includes(amenity)}
                    onChange={() => handleAmenityChange(amenity)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor={amenity} className="ml-2 text-sm text-gray-900 dark:text-gray-300">
                    {amenity}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              placeholder="Additional information about the bed..."
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-600"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                handleSubmit(e);
              }}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              {initialData ? 'Update Bed' : 'Add Bed'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const BedCard = ({ bed, onEdit, onDelete }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Available': return 'bg-green-100 text-green-800';
      case 'Occupied': return 'bg-red-100 text-red-800';
      case 'Maintenance': return 'bg-yellow-100 text-yellow-800';
      case 'Reserved': return 'bg-blue-100 text-blue-800';
      case 'Out of Service': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 border border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Bed {bed.bedNo}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Room: {bed.roomNo} | Floor: {bed.floorName}
          </p>
        </div>
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(bed.bedStatus)}`}>
          {bed.bedStatus}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">Type:</span>
          <span className="text-sm font-medium text-gray-900 dark:text-white">{bed.bedType}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">Category:</span>
          <span className="text-sm font-medium text-gray-900 dark:text-white">{bed.category}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">Charge:</span>
          <span className="text-sm font-medium text-gray-900 dark:text-white">${bed.bedCharge}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">Department:</span>
          <span className="text-sm font-medium text-gray-900 dark:text-white">{bed.department}</span>
        </div>
      </div>

      {bed.amenities.length > 0 && (
        <div className="mb-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Amenities:</p>
          <div className="flex flex-wrap gap-1">
            {bed.amenities.map(amenity => (
              <span
                key={amenity}
                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
              >
                {amenity}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-end space-x-2">
        <button
          onClick={() => onEdit(bed)}
          className="p-1 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
        >
          <Edit size={16} />
        </button>
        <button
          onClick={() => onDelete(bed)}
          className="p-1 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};

export default function BedMaster() {
  const [beds, setBeds] = useState(initialBeds);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBed, setEditingBed] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSubmit = (formData) => {
    if (editingBed) {
      setBeds(beds.map(bed => 
        bed.id === editingBed.id 
          ? { ...bed, ...formData }
          : bed
      ));
      showNotification('Bed updated successfully');
    } else {
      const newBed = {
        id: `B${(beds.length + 1).toString().padStart(3, '0')}`,
        ...formData
      };
      setBeds([...beds, newBed]);
      showNotification('Bed added successfully');
    }
    handleCloseModal();
  };

  const handleEdit = (bed) => {
    setEditingBed(bed);
    setIsModalOpen(true);
  };

  const handleDelete = (bed) => {
    if (window.confirm('Are you sure you want to delete this bed?')) {
      setBeds(beds.filter(b => b.id !== bed.id));
      showNotification('Bed deleted successfully');
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingBed(null);
  };

  const filteredBeds = beds.filter(bed => {
    const matchesSearch = bed.bedNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bed.roomNo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bed.floorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bed.bedType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === '' || bed.bedStatus === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = beds.reduce((acc, bed) => {
    acc[bed.bedStatus] = (acc[bed.bedStatus] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
            <Bed className="mr-3" size={32} />
            Bed Master
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage hospital beds and room assignments
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <Plus size={20} className="mr-2" />
          Add Bed
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow border border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{beds.length}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Total Beds</div>
        </div>
        {Object.entries(statusCounts).map(([status, count]) => (
          <div key={status} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow border border-gray-200 dark:border-gray-700">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{count}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{status}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search beds..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
          />
        </div>
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
        >
          <option value="">All Status</option>
          <option value="Available">Available</option>
          <option value="Occupied">Occupied</option>
          <option value="Maintenance">Maintenance</option>
          <option value="Reserved">Reserved</option>
          <option value="Out of Service">Out of Service</option>
        </select>
      </div>

      {/* Bed Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBeds.map(bed => (
          <BedCard
            key={bed.id}
            bed={bed}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {filteredBeds.length === 0 && (
        <div className="text-center py-12">
          <Bed size={64} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No beds found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {searchTerm || filterStatus ? 'Try adjusting your search or filter criteria.' : 'Start by adding your first bed.'}
          </p>
        </div>
      )}

      {/* Modal */}
      <AddBedModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        initialData={editingBed}
      />

      {/* Notification */}
      {notification && (
        <div className={`fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
          notification.type === 'success' 
            ? 'bg-green-100 text-green-800 border border-green-300' 
            : 'bg-red-100 text-red-800 border border-red-300'
        }`}>
          {notification.message}
        </div>
      )}
    </div>
  );
}