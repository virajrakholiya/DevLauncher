import { Service } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ServiceForm } from "./ServiceForm";
import { Pencil, X, Terminal, FolderOpen, ChevronRight } from "lucide-react";

interface ServiceListProps {
    services: Service[];
    editingId: string | null;
    onEdit: (service: Service) => void;
    onDelete: (serviceId: string) => void;
    onUpdate: (service: Service) => void;
    onCancelEdit: () => void;
}

export const ServiceList = ({
    services,
    editingId,
    onEdit,
    onDelete,
    onUpdate,
    onCancelEdit
}: ServiceListProps) => {
    if (services.length === 0 && !editingId) {
        return (
            <div className="flex flex-col items-center justify-center py-10 border-2 border-dashed border-muted/50 rounded-xl bg-muted/5">
                <div className="p-3 bg-muted/20 rounded-full mb-3">
                    <Terminal className="w-8 h-8 text-muted-foreground/40" />
                </div>
                <p className="text-sm font-medium text-muted-foreground/80">No services configured</p>
                <p className="text-xs text-muted-foreground/60">Press "Add Service" to include one</p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {services.map((service) => {
                const isEditing = service.id === editingId;

                if (isEditing) {
                    return (
                        <div key={service.id} className="p-4 rounded-xl border border-primary/20 bg-primary/5 ring-1 ring-primary/10 animate-in fade-in slide-in-from-top-2 duration-200">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-4">Edit Service</h4>
                            <ServiceForm
                                service={service}
                                onSubmit={(data) => onUpdate({ ...data, id: service.id } as Service)}
                                onCancel={onCancelEdit}
                            />
                        </div>
                    );
                }

                return (
                    <div
                        key={service.id}
                        className="group relative flex items-start gap-4 p-4 rounded-xl border border-muted/40 bg-card/50 hover:bg-card hover:border-muted-foreground/20 hover:shadow-sm transition-all duration-200"
                    >
                        <div className="flex-shrink-0 mt-1">
                            <div className="p-2 rounded-lg bg-muted group-hover:bg-primary/5 group-hover:text-primary transition-colors">
                                <Terminal className="w-4 h-4" />
                            </div>
                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-2">
                                <h4 className="font-bold text-base tracking-tight">{service.name}</h4>
                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8 text-muted-foreground hover:text-foreground"
                                        onClick={() => onEdit(service)}
                                    >
                                        <Pencil className="w-3.5 h-3.5" />
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                        onClick={() => onDelete(service.id)}
                                    >
                                        <X className="w-3.5 h-3.5" />
                                    </Button>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <div className="flex items-center gap-2 text-[11px] font-mono">
                                    <span className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-500 border border-cyan-500/10 uppercase font-black tracking-tight">
                                        <FolderOpen className="w-2.5 h-2.5" />
                                        Path
                                    </span>
                                    <span className="text-muted-foreground truncate" title={service.path}>
                                        {service.path}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 text-[11px] font-mono">
                                    <span className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-yellow-500/10 text-yellow-500 border border-yellow-500/10 uppercase font-black tracking-tight">
                                        <ChevronRight className="w-2.5 h-2.5" />
                                        Cmd
                                    </span>
                                    <span className="text-muted-foreground font-semibold">
                                        {service.command}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
