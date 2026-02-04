# DevLauncher

A modern desktop application for managing and running multiple development projects simultaneously. Built with Tauri, React, and TypeScript.

## Features

- **Project Management**: Create, edit, and delete multiple projects
- **Service Configuration**: Add multiple services to each project with custom paths and commands
- **One-Click Launch**: Run all services for a project simultaneously in separate terminal windows
- **Dark Mode**: Built-in theme toggle with dark mode as default
- **Modern UI**: Clean, developer-focused interface built with shadcn/ui
- **Smart Path Handling**: Automatic path normalization (Unix → Windows) while preserving case sensitivity
- **Toast Notifications**: Real-time feedback for service launches and errors

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **shadcn/ui** component library
- **Sonner** for toast notifications
- **Lucide React** for icons

### Backend
- **Tauri** (Rust) for native desktop capabilities
- **Windows Terminal/CMD** integration for service execution

## Installation

### Prerequisites
- Node.js (v18 or higher)
- Rust (latest stable)
- Windows OS (currently Windows-only due to terminal integration)

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd DevLauncher
```

2. Install dependencies:
```bash
npm install
```

3. Run in development mode:
```bash
npm run tauri dev
```

4. Build for production:
```bash
npm run tauri build
```

## Usage

### Creating a Project

1. Click the **"New Project"** button in the header
2. Enter a project name
3. Add services by clicking **"Add Service"**
4. For each service, provide:
   - **Service Name**: A descriptive name (e.g., "Backend", "Frontend")
   - **Local Path**: The directory where the command should run
   - **Execute Command**: The shell command to run (e.g., `npm run dev`, `python app.py`)
5. Click **"Create Project"**

### Running a Project

- Click the **"Run"** button on any project card
- All services will launch in separate terminal windows
- Toast notifications will show launch status and any errors

### Managing Services

- **Edit**: Click the edit button on a service to modify its configuration
- **Delete**: Click the delete icon to remove a service
- Services are edited inline within the project form for a seamless experience

## Project Structure

```
DevLauncher/
├── src/                      # React frontend
│   ├── components/           # UI components
│   │   ├── ui/              # shadcn/ui components
│   │   ├── ProjectList.tsx  # Project cards grid
│   │   ├── ProjectForm.tsx  # Project creation/editing
│   │   ├── ServiceList.tsx  # Service display
│   │   ├── ServiceForm.tsx  # Service creation/editing
│   │   └── ThemeToggle.tsx  # Dark/light mode toggle
│   ├── types/               # TypeScript interfaces
│   ├── App.tsx              # Main application
│   └── main.tsx             # Entry point
├── src-tauri/               # Rust backend
│   ├── src/
│   │   └── lib.rs           # Tauri commands & terminal spawning
│   ├── Cargo.toml           # Rust dependencies
│   └── tauri.conf.json      # Tauri configuration
└── package.json
```

## Data Storage

Projects are stored locally in JSON format at:
```
%APPDATA%/com.pc.devlauncher/projects.json
```

## Development

### Available Scripts

- `npm run dev` - Start Vite dev server
- `npm run build` - Build frontend for production
- `npm run tauri dev` - Run Tauri in development mode
- `npm run tauri build` - Build production executable

### Key Technologies

- **Tauri IPC**: Communication between React frontend and Rust backend
- **Rust std::process::Command**: Terminal process spawning
- **React Hooks**: State management (useState, useEffect)
- **Flexbox**: Responsive layouts with proper overflow handling

## Features in Detail

### Smart Path Normalization
- Automatically converts Unix-style paths (`/`) to Windows paths (`\`)
- Preserves character case for filenames and commands
- Trims whitespace from all inputs

### Theme System
- Dark mode by default
- Theme preference persisted in localStorage
- Smooth transitions between themes
- All components fully themed

### Error Handling
- Service-specific error messages via toast notifications
- Console logging for debugging
- Graceful handling of missing paths or invalid commands

## Future Enhancements

- Cross-platform support (macOS, Linux)
- Service status monitoring
- Log viewing within the app
- Environment variable management per service
- Service dependency ordering
- Project templates
- Import/export configurations
- Service health checks
- Auto-restart on failure

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Credits

Built with:
- [Tauri](https://tauri.app/) - Desktop application framework
- [React](https://react.dev/) - UI library
- [Vite](https://vitejs.dev/) - Build tool
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [shadcn/ui](https://ui.shadcn.com/) - Component library
- [Lucide Icons](https://lucide.dev/) - Icon library
- [Sonner](https://sonner.emilkowal.ski/) - Toast notifications
