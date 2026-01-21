import React from 'react';
import { Service } from '../types';

interface ServiceListProps {
    services: Service[];
    onEdit: (service: Service) => void;
    onDelete: (serviceId: string) => void;
}

export const ServiceList: React.FC<ServiceListProps> = ({ services, onEdit, onDelete }) => {
    if (services.length === 0) {
        return (
            <div className="empty-state">
                <p className="text-lg mb-2">No services yet</p>
                <p className="text-sm">Add a service to get started</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-3">
            {services.map((service) => (
                <div
                    key={service.id}
                    className="card p-4"
                    style={{ background: 'var(--bg-secondary)' }}
                >
                    <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-lg">{service.name}</h4>
                        <div className="flex gap-2">
                            <button
                                onClick={() => onEdit(service)}
                                className="btn btn-secondary btn-sm"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => onDelete(service.id)}
                                className="btn btn-danger btn-sm"
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                    <div className="text-sm text-secondary mb-1">
                        <span className="text-cyan">PATH:</span>{' '}
                        <span className="mono truncate" style={{ maxWidth: '300px', display: 'inline-block' }}>
                            {service.path}
                        </span>
                    </div>
                    <div className="text-sm text-secondary">
                        <span className="text-yellow">CMD:</span>{' '}
                        <span className="mono">{service.command}</span>
                    </div>
                </div>
            ))}
        </div>
    );
};
