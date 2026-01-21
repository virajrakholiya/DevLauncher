import React, { useState } from 'react';
import { Project, Service } from '../types';
import { ServiceList } from './ServiceList';
import { ServiceForm } from './ServiceForm';
import { Modal } from './Modal';

interface ProjectFormProps {
    project?: Project;
    onSubmit: (project: Omit<Project, 'id'> | Project) => void;
    onCancel: () => void;
}

export const ProjectForm: React.FC<ProjectFormProps> = ({ project, onSubmit, onCancel }) => {
    const [name, setName] = useState(project?.name || '');
    const [services, setServices] = useState<Service[]>(project?.services || []);
    const [showServiceModal, setShowServiceModal] = useState(false);
    const [editingService, setEditingService] = useState<Service | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;

        if (project) {
            onSubmit({ ...project, name: name.trim(), services });
        } else {
            onSubmit({ name: name.trim(), services });
        }
    };

    const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    const handleAddService = (serviceData: Omit<Service, 'id'>) => {
        const newService: Service = { ...serviceData, id: generateId() };
        setServices([...services, newService]);
        setShowServiceModal(false);
    };

    const handleEditService = (service: Service) => {
        setEditingService(service);
        setShowServiceModal(true);
    };

    const handleUpdateService = (updatedService: Service) => {
        setServices(services.map((s) => (s.id === updatedService.id ? updatedService : s)));
        setEditingService(null);
        setShowServiceModal(false);
    };

    const handleDeleteService = (serviceId: string) => {
        setServices(services.filter((s) => s.id !== serviceId));
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="mb-6">
                <label className="label">Project Name</label>
                <input
                    type="text"
                    className="input"
                    placeholder="e.g., My Awesome Project"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoFocus
                />
            </div>

            <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                    <label className="label" style={{ marginBottom: 0 }}>
                        Services ({services.length})
                    </label>
                    <button
                        type="button"
                        onClick={() => {
                            setEditingService(null);
                            setShowServiceModal(true);
                        }}
                        className="btn btn-cyan btn-sm"
                    >
                        + Add Service
                    </button>
                </div>
                <ServiceList
                    services={services}
                    onEdit={handleEditService}
                    onDelete={handleDeleteService}
                />
            </div>

            <div className="flex gap-3">
                <button type="submit" className="btn btn-primary w-full" disabled={!name.trim()}>
                    {project ? 'Update Project' : 'Create Project'}
                </button>
                <button type="button" onClick={onCancel} className="btn btn-secondary">
                    Cancel
                </button>
            </div>

            <Modal
                isOpen={showServiceModal}
                onClose={() => {
                    setShowServiceModal(false);
                    setEditingService(null);
                }}
                title={editingService ? 'Edit Service' : 'Add Service'}
            >
                <ServiceForm
                    service={editingService || undefined}
                    onSubmit={(service) => {
                        if ('id' in service) {
                            handleUpdateService(service as Service);
                        } else {
                            handleAddService(service);
                        }
                    }}
                    onCancel={() => {
                        setShowServiceModal(false);
                        setEditingService(null);
                    }}
                />
            </Modal>
        </form>
    );
};
