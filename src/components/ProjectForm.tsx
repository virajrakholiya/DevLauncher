import { useState } from "react";
import { Project, Service } from "@/types";
import { ServiceList } from "./ServiceList";
import { ServiceForm } from "./ServiceForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";

interface ProjectFormProps {
    project?: Project;
    onSubmit: (project: Omit<Project, "id"> | Project) => void;
    onCancel: () => void;
}

export const ProjectForm = ({ project, onSubmit, onCancel }: ProjectFormProps) => {
    const [name, setName] = useState(project?.name || "");
    const [services, setServices] = useState<Service[]>(project?.services || []);
    const [isAdding, setIsAdding] = useState(false);
    const [editingServiceId, setEditingServiceId] = useState<string | null>(null);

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

    const handleAddService = (serviceData: Omit<Service, "id">) => {
        const newService: Service = { ...serviceData, id: generateId() };
        setServices([...services, newService]);
        setIsAdding(false);
    };

    const handleUpdateService = (updatedService: Service) => {
        setServices(services.map((s) => (s.id === updatedService.id ? updatedService : s)));
        setEditingServiceId(null);
    };

    const handleDeleteService = (serviceId: string) => {
        setServices(services.filter((s) => s.id !== serviceId));
    };

    return (
        <form onSubmit={handleSubmit} className="flex-1 flex flex-col overflow-hidden space-y-6 px-2">
            <div className="space-y-3 shrink-0">
                <Label htmlFor="project-name" className="text-sm font-semibold opacity-70">
                    Project Name
                </Label>
                <Input
                    id="project-name"
                    placeholder="Enter project name..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-11 bg-muted/30 border-muted-foreground/20 focus-visible:ring-primary"
                    autoFocus
                />
            </div>

            <div className="flex-1 flex flex-col min-h-0 space-y-4">
                <div className="flex items-center justify-between shrink-0">
                    <div className="space-y-0.5">
                        <Label className="text-sm font-semibold opacity-70">
                            Services ({services.length})
                        </Label>
                    </div>
                    {!isAdding && (
                        <Button
                            type="button"
                            variant="secondary"
                            size="sm"
                            className="bg-primary/10 text-primary hover:bg-primary/20 border-0"
                            onClick={() => setIsAdding(true)}
                        >
                            <Plus className="w-4 h-4 mr-1.5" />
                            Add Service
                        </Button>
                    )}
                </div>

                <div className="flex-1 overflow-y-auto pr-2 -mr-2 space-y-4 custom-scrollbar">
                    {/* Inline Adding Form */}
                    {isAdding && (
                        <div className="sticky top-0 z-20 pb-4 mb-2 bg-background/95 backdrop-blur-sm border-b border-muted/50 animate-in fade-in slide-in-from-top-2 duration-300">
                            <div className="p-4 rounded-xl border border-primary/30 bg-primary/5 ring-1 ring-primary/10">
                                <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-4">New Service</h4>
                                <ServiceForm
                                    onSubmit={handleAddService}
                                    onCancel={() => setIsAdding(false)}
                                />
                            </div>
                        </div>
                    )}

                    <ServiceList
                        services={services}
                        editingId={editingServiceId}
                        onEdit={(service) => setEditingServiceId(service.id)}
                        onDelete={handleDeleteService}
                        onUpdate={handleUpdateService}
                        onCancelEdit={() => setEditingServiceId(null)}
                    />
                </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-muted/50 shrink-0">
                <Button type="submit" className="flex-1 h-11 text-base font-bold" disabled={!name.trim()}>
                    {project ? "Update Project" : "Create Project"}
                </Button>
                <Button type="button" variant="outline" className="h-11 px-8 font-semibold" onClick={onCancel}>
                    Cancel
                </Button>
            </div>
        </form>
    );
};
