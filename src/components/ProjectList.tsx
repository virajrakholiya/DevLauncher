import { Project } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription } from "@/components/ui/empty";
import { Play, Pencil, Trash2, Terminal, FolderOpen } from "lucide-react";

interface ProjectListProps {
    projects: Project[];
    onRun: (project: Project) => void;
    onEdit: (project: Project) => void;
    onDelete: (projectId: string) => void;
}

export const ProjectList = ({
    projects,
    onRun,
    onEdit,
    onDelete,
}: ProjectListProps) => {
    if (projects.length === 0) {
        return (
            <Empty className="mt-16 border-2">
                <EmptyHeader>
                    <EmptyMedia variant="icon">
                        <FolderOpen className="w-6 h-6" />
                    </EmptyMedia>
                    <EmptyTitle>No Projects Yet</EmptyTitle>
                    <EmptyDescription>Create your first project to get started</EmptyDescription>
                </EmptyHeader>
            </Empty>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
                <Card key={project.id} className="group hover:shadow-lg transition-all duration-200 h-full flex flex-col">
                    <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                            <CardTitle className="text-lg truncate max-w-[180px]">
                                {project.name}
                            </CardTitle>
                            <Badge variant="secondary" className="font-mono text-[10px] uppercase">
                                {project.services.length} {project.services.length === 1 ? "service" : "services"}
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                        <div className="flex-1 space-y-4">
                            {project.services.length > 0 ? (
                                <div className="space-y-2">
                                    {project.services.slice(0, 3).map((service) => (
                                        <div
                                            key={service.id}
                                            className="flex items-center gap-2 py-1.5 border-b border-border/50 last:border-0"
                                        >
                                            <Terminal className="w-3.5 h-3.5 text-green-500" />
                                            <span className="text-sm font-medium">{service.name}</span>
                                            <span className="font-mono text-xs text-muted-foreground truncate max-w-[100px] ml-auto">
                                                {service.command}
                                            </span>
                                        </div>
                                    ))}
                                    {project.services.length > 3 && (
                                        <p className="text-xs text-muted-foreground italic ml-1">
                                            +{project.services.length - 3} more services...
                                        </p>
                                    )}
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center py-6 opacity-40">
                                    <Terminal className="w-6 h-6 mb-2" />
                                    <p className="text-xs">No services</p>
                                </div>
                            )}
                        </div>

                        <div className="flex gap-2 pt-6 mt-auto">
                            <Button
                                onClick={() => onRun(project)}
                                className="flex-[2] h-9 font-bold"
                                disabled={project.services.length === 0}
                            >
                                <Play className="w-4 h-4 mr-2" />
                                Run
                            </Button>
                            <Button
                                variant="outline"
                                className="flex-1 h-9 font-semibold"
                                onClick={() => onEdit(project)}
                            >
                                <Pencil className="w-4 h-4 mr-2" />
                                Edit
                            </Button>
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-9 w-9 text-destructive hover:text-white hover:bg-destructive shrink-0"
                                onClick={() => onDelete(project.id)}
                            >
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};
