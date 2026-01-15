import React from "react";
import { Copy } from "lucide-react";
import toast from "react-hot-toast";
import Modal from "./Modal";

function LinkShareComponentModal({ isOpen, onClose, link }) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      toast.success("Link copied");
    } catch {
      toast.error("Copy failed");
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Share File"
      confirmText="Copy"
      cancelText="Close"
      onConfirm={handleCopy}
      confirmationButtonClass="bg-purple-600 hover:bg-purple-700"
      size="md"
    >
      <div className="space-y-3">
        <p className="text-sm text-gray-600">
          Share this link with others to give them access to this file:
        </p>

        <div className="flex items-center gap-2 border rounded-md px-3 py-2 bg-gray-50 border-purple-600">
          <input
            type="text"
            value={link}
            readOnly
            className="flex-1 bg-transparent text-sm outline-none"
          />
          <button
            onClick={handleCopy}
            className="text-purple-600 hover:text-purple-900"
            title="Copy link"
          >
            <Copy size={18} />
          </button>
        </div>

        <p className="text-xs text-gray-500">
          Anyone with this link can access this file.
        </p>
      </div>
    </Modal>
  );
}

export default LinkShareComponentModal;
