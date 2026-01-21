import React, { useState } from 'react';
import { Service } from '../types';

interface ServiceFormProps {
    service?: Service;
    onSubmit: (service: Omit<Service, 'id'> | Service) => void;
    onCancel: () => void;
}

export const ServiceForm: React.FC<ServiceFormProps> = ({ service, onSubmit, onCancel }) => {
    const [name, setName] = useState(service?.name || '');
    const [path, setPath] = useState(service?.path || '');
    const [command, setCommand] = useState(service?.command || '');

    const handleSubmit = () => {
        if (!name.trim() || !path.trim() || !command.trim()) return;

        if (service) {
            onSubmit({ ...service, name: name.trim(), path: path.trim(), command: command.trim() });
        } else {
            onSubmit({ name: name.trim(), path: path.trim(), command: command.trim() });
        }
    };

    return (
        <div>
            <div className="mb-4">
                <label className="label">Service Name</label>
                <input
                    type="text"
                    className="input"
                    placeholder="e.g., Frontend, Backend, Database"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoFocus
                />
            </div>

            <div className="mb-4">
                <label className="label">Local Path</label>
                <input
                    type="text"
                    className="input mono"
                    placeholder="e.g., C:\Projects\MyApp\frontend"
                    value={path}
                    onChange={(e) => setPath(e.target.value)}
                />
                <p className="text-xs text-secondary mt-2">
                    The directory where the command will execute
                </p>
            </div>

            <div className="mb-6">
                <label className="label">Command</label>
                <input
                    type="text"
                    className="input mono"
                    placeholder="e.g., npm run dev"
                    value={command}
                    onChange={(e) => setCommand(e.target.value)}
                />
            </div>

            <div className="flex gap-3">
                <button onClick={handleSubmit} className="btn btn-primary w-full">
                    {service ? 'Update Service' : 'Add Service'}
                </button>
                <button type="button" onClick={onCancel} className="btn btn-secondary">
                    Cancel
                </button>
            </div>
        </div>
    );
};
