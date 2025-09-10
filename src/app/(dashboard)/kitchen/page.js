 'use client';

import { useState } from 'react';
import AddModal from '@/components/AddModal';
import Button from '@/components/Button';
import Table from '@/components/Table';
import toast from 'react-hot-toast';

const AddInventoryModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    description: '',
    group: '',
    openingQty: '0.00',
    unit: '',
    balanceQty: '0.00',
    salePrice: '0.00',
    costPrice: '0.00',
    lastPurchPrice: '0.00'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <AddModal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Item' : 'Add New Item'}
      onSubmit={handleSubmit}
    >
      <form className="space-y-4 max-h-96 overflow-y-auto">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Item Information</h2>
        
        <div className="flex p-4 bg-gray-100 border border-gray-400">
          {/* Left Form Section */}
          <div className="flex-1 pr-4">
            <div className="space-y-3">
              {/* Description */}
              <div className="flex items-center">
                <label className="text-red-800 font-semibold w-32 text-right pr-3">
                  Description
                </label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="flex-1 border border-gray-400 px-2 py-1 bg-white"
                  required
                />
              </div>

              {/* Group */}
              <div className="flex items-center">
                <label className="text-red-800 font-semibold w-32 text-right pr-3">
                  Group
                </label>
                <select
                  value={formData.group}
                  onChange={(e) => setFormData({ ...formData, group: e.target.value })}
                  className="flex-1 border border-gray-400 px-2 py-1 bg-white"
                  required
                >
                  <option value="">Select Group</option>
                  <option value="personal-care">Personal Care</option>
                  <option value="household">Household</option>
                  <option value="medical">Medical</option>
                  <option value="office-supplies">Office Supplies</option>
                </select>
              </div>

              {/* Opening Qty */}
              <div className="flex items-center">
                <label className="text-red-800 font-semibold w-32 text-right pr-3">
                  Opening Qty.
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.openingQty}
                  onChange={(e) => setFormData({ ...formData, openingQty: e.target.value })}
                  className="w-24 border border-gray-400 px-2 py-1 bg-white text-right"
                />
                <span className="mx-2 text-red-800 font-semibold">Unit</span>
                <select
                  value={formData.unit}
                  onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                  className="w-24 border border-gray-400 px-2 py-1 bg-white"
                  required
                >
                  <option value="">Select</option>
                  <option value="pcs">Pcs</option>
                  <option value="kg">Kg</option>
                  <option value="ltr">Ltr</option>
                  <option value="box">Box</option>
                  <option value="pack">Pack</option>
                </select>
              </div>

              {/* Balance Qty */}
              <div className="flex items-center">
                <label className="text-red-800 font-semibold w-32 text-right pr-3">
                  Balance Qty.
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.balanceQty}
                  onChange={(e) => setFormData({ ...formData, balanceQty: e.target.value })}
                  className="w-24 border border-gray-400 px-2 py-1 bg-white text-right"
                />
              </div>

              {/* Sale Price */}
              <div className="flex items-center">
                <label className="text-red-800 font-semibold w-32 text-right pr-3">
                  Sale Price ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.salePrice}
                  onChange={(e) => setFormData({ ...formData, salePrice: e.target.value })}
                  className="w-24 border border-gray-400 px-2 py-1 bg-white text-right"
                />
              </div>

              {/* Cost Price */}
              <div className="flex items-center">
                <label className="text-red-800 font-semibold w-32 text-right pr-3">
                  Cost Price ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.costPrice}
                  onChange={(e) => setFormData({ ...formData, costPrice: e.target.value })}
                  className="w-24 border border-gray-400 px-2 py-1 bg-white text-right"
                />
              </div>

              {/* Last Purc. Price */}
              <div className="flex items-center">
                <label className="text-red-800 font-semibold w-32 text-right pr-3">
                  Last Purc. Price ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.lastPurchPrice}
                  onChange={(e) => setFormData({ ...formData, lastPurchPrice: e.target.value })}
                  className="w-24 border border-gray-400 px-2 py-1 bg-white text-right"
                />
              </div>
            </div>
          </div>

          {/* Right Image Section */}
          <div className="w-80 pl-4 border-l border-gray-300">
            <div className="border border-gray-400 h-48 bg-gray-50 flex items-center justify-center">
              <img
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='150' viewBox='0 0 200 150'%3E%3Crect width='200' height='150' fill='%23f0f0f0' stroke='%23ccc'/%3E%3Ctext x='100' y='75' text-anchor='middle' font-family='Arial' font-size='14' fill='%23666'%3EProduct Image%3C/text%3E%3C/svg%3E"
                alt="Product placeholder"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </form>
    </AddModal>
  );
};

export default function InventoryPage() {
  const [inventory, setInventory] = useState([
    {
      id: 'I001',
      description: 'TOOTH BRUSH',
      group: 'personal-care',
      openingQty: '0.00',
      unit: 'pcs',
      balanceQty: '0.00',
      salePrice: '0.00',
      costPrice: '11.00',
      lastPurchPrice: '11.00'
    }
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const handleSubmit = (formData) => {
    if (editingItem) {
      // Update existing item
      setInventory(inventory.map(item => 
        item.id === editingItem.id 
          ? { ...item, ...formData }
          : item
      ));
      toast.success('Item updated successfully');
    } else {
      // Add new item
      const newItem = {
        id: `I${(inventory.length + 1).toString().padStart(3, '0')}`,
        ...formData
      };
      setInventory([...inventory, newItem]);
      toast.success('Item added successfully');
    }
    handleCloseModal();
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleDelete = (item) => {
    if (confirm('Are you sure you want to delete this item?')) {
      setInventory(inventory.filter(i => i.id !== item.id));
      toast.success('Item deleted successfully');
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'description', label: 'Description' },
    { key: 'group', label: 'Group' },
    { key: 'balanceQty', label: 'Balance Qty' },
    { key: 'unit', label: 'Unit' },
    { key: 'salePrice', label: 'Sale Price' },
    { key: 'costPrice', label: 'Cost Price' }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Inventory Management
        </h1>
        <Button onClick={() => setIsModalOpen(true)}>
          Add Item
        </Button>
      </div>

      <Table
        columns={columns}
        data={inventory}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <AddInventoryModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        initialData={editingItem}
      />
    </div>
  );
}