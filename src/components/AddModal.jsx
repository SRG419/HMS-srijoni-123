'use client';

import Modal from './Modal';
import Button from './Button';

const AddModal = ({
  isOpen,
  onClose,
  title,
  children,
  onSubmit,
  isSubmitting = false
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      footer={
        <>
          <Button
            variant="secondary"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            onClick={onSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving...' : 'Save'}
          </Button>
        </>
      }
    >
      {children}
    </Modal>
  );
};

export default AddModal;
