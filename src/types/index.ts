export interface Service {
    id: string;
    name: string;
    path: string;
    command: string;
}

export interface Project {
    id: string;
    name: string;
    services: Service[];
}
