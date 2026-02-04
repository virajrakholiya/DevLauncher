import { useState, useEffect } from "react";
import { invoke } from "@tauri-apps/api/core";
import { Project } from "@/types";
import { ProjectList } from "@/components/ProjectList";
import { ProjectForm } from "@/components/ProjectForm";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Spinner } from "@/components/ui/spinner";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { Plus, Rocket } from "lucide-react";

function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [deleteProjectId, setDeleteProjectId] = useState<string | null>(null);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const data = await invoke<Project[]>("load_projects");
      setProjects(data);
    } catch (error) {
      console.error("Failed to load projects:", error);
    } finally {
      setLoading(false);
    }
  };

  const saveProjects = async (newProjects: Project[]) => {
    try {
      await invoke("save_projects", { projects: newProjects });
      setProjects(newProjects);
    } catch (error) {
      console.error("Failed to save projects:", error);
    }
  };

  const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  const handleCreateProject = (projectData: Omit<Project, "id">) => {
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
    setDeleteProjectId(projectId);
  };

  const confirmDeleteProject = () => {
    if (deleteProjectId) {
      saveProjects(projects.filter((p) => p.id !== deleteProjectId));
      setDeleteProjectId(null);
    }
  };

  const handleRunProject = async (project: Project) => {
    toast.message(`Launching ${project.name}...`, {
      description: `Spawning ${project.services.length} services`,
    });

    for (const service of project.services) {
      try {
        await invoke("run_service", {
          path: service.path,
          command: service.command
        });
      } catch (error) {
        console.error(`Failed to run service ${service.name}:`, error);
        toast.error(`Failed to launch ${service.name}`, {
          description: String(error),
        });
      }
    }
  };

  const handleEditProject = (project: Project) => {
    setEditingProject(project);
    setShowProjectModal(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner fontSize="2rem" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <Toaster richColors position="top-right" />

      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Rocket className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              DevLauncher
            </h1>
            <p className="text-sm text-muted-foreground">
              Run all your services with a single click
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            onClick={() => {
              setEditingProject(null);
              setShowProjectModal(true);
            }}
          >
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>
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
      <Dialog
        open={showProjectModal}
        onOpenChange={(open) => {
          if (!open) {
            setShowProjectModal(false);
            setEditingProject(null);
          }
        }}
      >
        <DialogContent className="max-w-lg max-h-[90vh] flex flex-col p-6 ">
          <DialogHeader>
            <DialogTitle>
              {editingProject ? "Edit Project" : "New Project"}
            </DialogTitle>
          </DialogHeader>
          <ProjectForm
            project={editingProject || undefined}
            onSubmit={(project) => {
              if ("id" in project) {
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
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteProjectId} onOpenChange={(open) => !open && setDeleteProjectId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Project</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this project? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDeleteProject} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default App;
