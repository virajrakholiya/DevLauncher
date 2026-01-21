import React from 'react';
import { Project } from '../types';

interface ProjectListProps {
    projects: Project[];
    onRun: (project: Project) => void;
    onEdit: (project: Project) => void;
    onDelete: (projectId: string) => void;
}

export const ProjectList: React.FC<ProjectListProps> = ({
    projects,
    onRun,
    onEdit,
    onDelete,
}) => {
    if (projects.length === 0) {
        return (
            <div className="empty-state" style={{ marginTop: '60px' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📂</div>
                <p className="text-xl font-bold mb-2">No Projects Yet</p>
                <p className="text-secondary">Create your first project to get started</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
                <div key={project.id} className="card">
                    <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xl font-black truncate" style={{ maxWidth: '200px' }}>
                                {project.name}
                            </h3>
                            <span className="badge badge-cyan">{project.services.length} services</span>
                        </div>

                        {project.services.length > 0 && (
                            <div className="mb-4">
                                {project.services.slice(0, 3).map((service) => (
                                    <div
                                        key={service.id}
                                        className="flex items-center gap-2 py-2"
                                        style={{ borderBottom: '1px solid var(--bg-secondary)' }}
                                    >
                                        <span className="text-green">▸</span>
                                        <span className="text-sm font-bold">{service.name}</span>
                                        <span className="mono text-xs text-secondary truncate" style={{ maxWidth: '120px' }}>
                                            {service.command}
                                        </span>
                                    </div>
                                ))}
                                {project.services.length > 3 && (
                                    <p className="text-xs text-secondary mt-2">
                                        +{project.services.length - 3} more services
                                    </p>
                                )}
                            </div>
                        )}

                        <div className="flex gap-2 mt-4">
                            <button
                                onClick={() => onRun(project)}
                                className="btn btn-success w-full"
                                disabled={project.services.length === 0}
                            >
                                ▶ Run All
                            </button>
                        </div>
                        <div className="flex gap-2 mt-2">
                            <button onClick={() => onEdit(project)} className="btn btn-secondary btn-sm w-full">
                                Edit
                            </button>
                            <button onClick={() => onDelete(project.id)} className="btn btn-danger btn-sm">
                                🗑
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};
