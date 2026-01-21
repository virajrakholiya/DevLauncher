import { useState } from "react";
import { Service } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ServiceFormProps {
    service?: Service;
    onSubmit: (service: Omit<Service, "id"> | Service) => void;
    onCancel: () => void;
}

export const ServiceForm = ({ service, onSubmit, onCancel }: ServiceFormProps) => {
    const [name, setName] = useState(service?.name || "");
    const [path, setPath] = useState(service?.path || "");
    const [command, setCommand] = useState(service?.command || "");

    const handleSubmit = () => {
        if (!name.trim() || !path.trim() || !command.trim()) return;

        // Path Normalization: Convert Unix slashes to Windows while preserving case
        const normalizedPath = path.trim().replace(/\//g, "\\");

        if (service) {
            onSubmit({
                ...service,
                name: name.trim(),
                path: normalizedPath,
                command: command.trim()
            });
        } else {
            onSubmit({
                name: name.trim(),
                path: normalizedPath,
                command: command.trim()
            });
        }
    };

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="service-name" className="text-[10px] uppercase font-bold text-muted-foreground ml-1">
                        Service Name
                    </Label>
                    <Input
                        id="service-name"
                        placeholder="e.g., Backend"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="h-9 bg-background focus:ring-1"
                        autoFocus
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="service-path" className="text-[10px] uppercase font-bold text-muted-foreground ml-1">
                        Local Path
                    </Label>
                    <Input
                        id="service-path"
                        className="h-9 bg-background focus:ring-1 font-mono text-xs"
                        placeholder="C:\Projects\..."
                        value={path}
                        onChange={(e) => setPath(e.target.value)}
                    />
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="service-command" className="text-[10px] uppercase font-bold text-muted-foreground ml-1">
                    Execute Command
                </Label>
                <div className="relative">
                    <Input
                        id="service-command"
                        className="h-9 pr-20 bg-background focus:ring-1 font-mono text-xs"
                        placeholder="e.g., npm run dev"
                        value={command}
                        onChange={(e) => setCommand(e.target.value)}
                    />
                    <div className="absolute right-2 top-1.5 px-1.5 py-0.5 rounded bg-muted text-[9px] font-mono text-muted-foreground pointer-events-none border">
                        Shell
                    </div>
                </div>
            </div>

            <div className="flex gap-2 justify-end pt-2">
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-8 px-4 text-xs font-semibold"
                    onClick={onCancel}
                >
                    Cancel
                </Button>
                <Button
                    type="button"
                    size="sm"
                    className="h-8 px-6 text-xs font-bold"
                    onClick={handleSubmit}
                >
                    {service ? "Apply Changes" : "Save Service"}
                </Button>
            </div>
        </div>
    );
};
