import React from 'react';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between p-6" style={{ borderBottom: '3px solid #fff' }}>
                    <h2 className="text-xl font-black">{title}</h2>
                    <button
                        onClick={onClose}
                        className="btn btn-secondary btn-icon"
                        style={{ padding: '8px', width: '36px', height: '36px' }}
                    >
                        ✕
                    </button>
                </div>
                <div className="p-6">{children}</div>
            </div>
        </div>
    );
};
