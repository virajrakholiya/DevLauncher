# Project Runner

A bold, brutalist desktop application for managing and running multiple development projects simultaneously.

## Overview

Project Runner is a Windows desktop application built with Tauri that allows developers to manage multiple projects, each containing multiple services. With a single click, launch all services for a project in separate terminal windows.

## Features

### Core Functionality

- **Project Management**: Create, edit, and delete multiple projects
- **Service Configuration**: Add multiple services to each project
- **Parallel Execution**: Run all services simultaneously with one click
- **Terminal Integration**: Each service launches in its own terminal window
- **Path-Aware Execution**: Commands execute in their configured service directories

### Service Configuration

Each service requires:
- **Name**: Identifier for the service
- **Local Path**: Working directory where the command executes
- **Command**: Shell command to run (e.g., `npm start`, `python app.py`)

## Technology Stack

### Frontend
- **Framework**: React with TypeScript
- **Styling**: Tailwind CSS with neo-brutalism design system
- **State Management**: React hooks (useState, useEffect)

### Backend
- **Framework**: Tauri (Rust)
- **IPC**: Tauri commands for Rust-JavaScript communication
- **Process Management**: Tokio for async process spawning
- **Terminal**: Windows Terminal or CMD integration

### Design System

**Neo-Brutalism Aesthetic**:
- Bold, thick borders (4-8px)
- High contrast color palette
- Sharp corners and geometric shapes
- Heavy shadows for depth
- Vibrant accent colors
- Monospace typography for technical elements

## Architecture

### Frontend Structure

```
src/
├── App.tsx                 # Main application component
├── components/
│   ├── ProjectList.tsx     # Display all projects
│   ├── ProjectForm.tsx     # Create/edit projects
│   ├── ServiceList.tsx     # Display services in a project
│   └── ServiceForm.tsx     # Add/edit services
├── types/
│   └── index.ts            # TypeScript interfaces
└── styles/
    └── globals.css         # Tailwind configuration
```

### Backend Structure

```
src-tauri/
├── src/
│   ├── main.rs             # Tauri setup and window config
│   ├── commands.rs         # Tauri command handlers
│   └── terminal.rs         # Terminal spawning logic
├── Cargo.toml              # Rust dependencies
└── tauri.conf.json         # Tauri configuration
```

### Data Flow

1. User interacts with React UI
2. UI calls Tauri commands via `invoke()`
3. Rust backend processes request
4. For "Run Project":
   - Backend spawns terminal processes
   - Each terminal opens in service path
   - Command executes automatically
5. State updates propagate to UI

## Key Implementation Details

### Terminal Spawning (Rust)

```rust
use std::process::Command;

#[tauri::command]
fn run_service(path: String, command: String) -> Result<(), String> {
    Command::new("cmd")
        .args(&["/C", "start", "cmd", "/K", &format!("cd /d {} && {}", path, command)])
        .spawn()
        .map_err(|e| e.to_string())?;
    Ok(())
}
```

### Data Persistence

Projects and services are stored in:
- **Location**: `%APPDATA%/project-runner/projects.json`
- **Format**: JSON array of project objects
- **Access**: Via Tauri filesystem API

### Type Definitions

```typescript
interface Service {
  id: string;
  name: string;
  path: string;
  command: string;
}

interface Project {
  id: string;
  name: string;
  services: Service[];
}
```

## User Interface

### Main Views

1. **Dashboard**: List of all projects with quick actions
2. **Project Detail**: View and manage services for a project
3. **Forms**: Modal dialogs for creating/editing projects and services

### Key Interactions

- **Run Project**: Single button spawns all service terminals
- **Add Service**: Form with path picker and command input
- **Edit/Delete**: Inline actions for projects and services
- **Validation**: Real-time validation of paths and commands

### Design Elements

- **Cards**: Thick borders with offset shadows
- **Buttons**: Bold with hover animations
- **Forms**: High contrast inputs with prominent labels
- **Icons**: Simple, geometric shapes
- **Colors**: Black, white, yellow, cyan, and accent colors

## Installation & Setup

## Configuration

### Tauri Permissions

Required in `tauri.conf.json`:
- `shell:allow-execute` - Spawn terminal processes
- `fs:allow-read` - Read project data
- `fs:allow-write` - Save project data

### Environment Variables

- `TAURI_DEV_PORT`: Development server port (default: 1420)
- `TERMINAL_APP`: Terminal application to use (default: Windows Terminal)

## Future Enhancements

- Service status monitoring
- Log viewing in-app
- Environment variable management per service
- Service dependency ordering
- Multi-platform support (macOS, Linux)
- Import/export project configurations
- Templates for common project types
- Service health checks
- Automatic restart on failure

## Contributing

Contributions are welcome! Areas for improvement:
- Cross-platform terminal integration
- Enhanced error handling and logging
- UI/UX refinements
- Performance optimizations
- Automated testing

## License

[Your chosen license here]

## Credits

Built with:
- [Tauri](https://tauri.app/) - Desktop application framework
- [React](https://react.dev/) - UI library
- [Tailwind CSS](https://tailwindcss.com/) - Styling framework
- [Lucide Icons](https://lucide.dev/) - Icon library

---

**Neo-Brutalism Design Philosophy**: This application embraces the bold, unapologetic aesthetic of neo-brutalism. Every element is intentionally visible, borders are thick, shadows are heavy, and the interface makes no attempt to hide its digital nature. The design prioritizes clarity, functionality, and visual impact over subtle refinement.