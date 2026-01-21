import { useState, useEffect } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { Project } from './types';
import { ProjectList } from './components/ProjectList';
import { ProjectForm } from './components/ProjectForm';
import { Modal } from './components/Modal';

function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const data = await invoke<Project[]>('load_projects');
      setProjects(data);
    } catch (error) {
      console.error('Failed to load projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveProjects = async (newProjects: Project[]) => {
    try {
      await invoke('save_projects', { projects: newProjects });
      setProjects(newProjects);
    } catch (error) {
      console.error('Failed to save projects:', error);
    }
  };

  const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  const handleCreateProject = (projectData: Omit<Project, 'id'>) => {
    const newProject: Project = { ...projectData, id: generateId() };
    saveProjects([...projects, newProject]);
    setShowProjectModal(false);
  };

  const handleUpdateProject = (updatedProject: Project) => {
    saveProjects(projects.map((p) => (p.id === updatedProject.id ? updatedProject : p)));
    setEditingProject(null);
    setShowProjectModal(false);
  };

  const handleDeleteProject = (projectId: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      saveProjects(projects.filter((p) => p.id !== projectId));
    }
  };

  const handleRunProject = async (project: Project) => {
    try {
      await invoke('run_project', { project });
    } catch (error) {
      console.error('Failed to run project:', error);
      alert(`Failed to run project: ${error}`);
    }
  };

  const handleEditProject = (project: Project) => {
    setEditingProject(project);
    setShowProjectModal(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center" style={{ minHeight: '100vh' }}>
        <div className="text-xl font-bold text-secondary">Loading...</div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', padding: '24px' }}>
      {/* Header */}
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black" style={{ letterSpacing: '-0.03em' }}>
            <span className="text-yellow">DEV</span>
            <span>LAUNCHER</span>
          </h1>
          <p className="text-sm text-secondary mt-1">
            Run all your services with a single click
          </p>
        </div>
        <button
          onClick={() => {
            setEditingProject(null);
            setShowProjectModal(true);
          }}
          className="btn btn-primary"
        >
          + New Project
        </button>
      </header>

      {/* Project List */}
      <main>
        <ProjectList
          projects={projects}
          onRun={handleRunProject}
          onEdit={handleEditProject}
          onDelete={handleDeleteProject}
        />
      </main>

      {/* Project Modal */}
      <Modal
        isOpen={showProjectModal}
        onClose={() => {
          setShowProjectModal(false);
          setEditingProject(null);
        }}
        title={editingProject ? 'Edit Project' : 'New Project'}
      >
        <ProjectForm
          project={editingProject || undefined}
          onSubmit={(project) => {
            if ('id' in project) {
              handleUpdateProject(project as Project);
            } else {
              handleCreateProject(project);
            }
          }}
          onCancel={() => {
            setShowProjectModal(false);
            setEditingProject(null);
          }}
        />
      </Modal>
    </div>
  );
}

export default App;