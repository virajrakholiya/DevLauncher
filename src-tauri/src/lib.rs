/* Remove shell plugin - not needed, using std::process::Command directly */
use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;
use std::process::Command;
use tauri::Manager;

#[cfg(target_os = "windows")]
use std::os::windows::process::CommandExt;

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct Service {
    pub id: String,
    pub name: String,
    pub path: String,
    pub command: String,
}

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct Project {
    pub id: String,
    pub name: String,
    pub services: Vec<Service>,
}

fn get_projects_file_path(app_handle: &tauri::AppHandle) -> Result<PathBuf, String> {
    let app_data_dir = app_handle
        .path()
        .app_data_dir()
        .map_err(|e| e.to_string())?;
    
    // Create dir if it doesn't exist
    fs::create_dir_all(&app_data_dir).map_err(|e| e.to_string())?;
    
    Ok(app_data_dir.join("projects.json"))
}

#[tauri::command]
fn load_projects(app_handle: tauri::AppHandle) -> Result<Vec<Project>, String> {
    let path = get_projects_file_path(&app_handle)?;
    
    if !path.exists() {
        return Ok(Vec::new());
    }
    
    let content = fs::read_to_string(&path).map_err(|e| e.to_string())?;
    let projects: Vec<Project> = serde_json::from_str(&content).map_err(|e| e.to_string())?;
    
    Ok(projects)
}

#[tauri::command]
fn save_projects(app_handle: tauri::AppHandle, projects: Vec<Project>) -> Result<(), String> {
    let path = get_projects_file_path(&app_handle)?;
    let content = serde_json::to_string_pretty(&projects).map_err(|e| e.to_string())?;
    
    fs::write(&path, content).map_err(|e| e.to_string())?;
    
    Ok(())
}

#[tauri::command]
fn run_service(path: String, command: String) -> Result<(), String> {
    // Validate the path exists
    let working_dir = std::path::Path::new(&path);
    if !working_dir.exists() {
        return Err(format!("Path does not exist: {}", path));
    }

    // On Windows, we need to spawn a new console window
    // Using CREATE_NEW_CONSOLE flag (0x00000010)
    #[cfg(target_os = "windows")]
    {
        Command::new("cmd")
            .args(&["/K", &command])
            .current_dir(&path)
            .creation_flags(0x00000010) // CREATE_NEW_CONSOLE
            .spawn()
            .map_err(|e| format!("Failed to spawn terminal: {}", e))?;
    }

    #[cfg(not(target_os = "windows"))]
    {
        Command::new("sh")
            .args(&["-c", &command])
            .current_dir(&path)
            .spawn()
            .map_err(|e| format!("Failed to spawn terminal: {}", e))?;
    }

    Ok(())
}

#[tauri::command]
fn run_project(project: Project) -> Result<(), String> {
    for service in project.services {
        run_service(service.path, service.command)?;
    }
    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            load_projects,
            save_projects,
            run_service,
            run_project
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
