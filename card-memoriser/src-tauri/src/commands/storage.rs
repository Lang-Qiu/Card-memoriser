use crate::paths::ensure_data_dir;
use chrono::Local;
use serde::{Deserialize, Serialize};
use std::path::PathBuf;

#[derive(Debug, Serialize, Deserialize)]
pub struct HistoryEntry {
    pub filename: String,
    pub created_at: i64,
    pub contract: Option<serde_json::Value>,
    pub declarer: Option<String>,
}

fn read_json(path: &PathBuf) -> Result<serde_json::Value, String> {
    let content = std::fs::read_to_string(path).map_err(|e| e.to_string())?;
    serde_json::from_str(&content).map_err(|e| e.to_string())
}

fn write_json(path: &PathBuf, value: &serde_json::Value) -> Result<(), String> {
    let content = serde_json::to_string_pretty(value).map_err(|e| e.to_string())?;
    std::fs::write(path, content).map_err(|e| e.to_string())
}

fn guard_filename(filename: &str) -> Result<(), String> {
    if filename.contains('/') || filename.contains('\\') || filename.contains("..") {
        return Err("Invalid filename".into());
    }
    Ok(())
}

#[tauri::command]
pub fn get_data_dir() -> Result<String, String> {
    let dir = ensure_data_dir()?;
    Ok(dir.to_string_lossy().into_owned())
}

#[tauri::command]
pub fn load_config() -> Result<Option<serde_json::Value>, String> {
    let dir = ensure_data_dir()?;
    let path = dir.join("config.json");
    if !path.exists() {
        return Ok(None);
    }
    Ok(Some(read_json(&path)?))
}

#[tauri::command]
pub fn save_config(config: serde_json::Value) -> Result<(), String> {
    let dir = ensure_data_dir()?;
    write_json(&dir.join("config.json"), &config)
}

#[tauri::command]
pub fn load_current_game() -> Result<Option<serde_json::Value>, String> {
    let dir = ensure_data_dir()?;
    let path = dir.join("current.json");
    if !path.exists() {
        return Ok(None);
    }
    Ok(Some(read_json(&path)?))
}

#[tauri::command]
pub fn save_current_game(state: serde_json::Value) -> Result<(), String> {
    let dir = ensure_data_dir()?;
    write_json(&dir.join("current.json"), &state)
}

#[tauri::command]
pub fn clear_current_game() -> Result<(), String> {
    let dir = ensure_data_dir()?;
    let path = dir.join("current.json");
    if path.exists() {
        std::fs::remove_file(path).map_err(|e| e.to_string())?;
    }
    Ok(())
}

fn next_history_filename(history_dir: &PathBuf, date_str: &str) -> String {
    for n in 1..=9999u32 {
        let name = format!("{}-{:03}.json", date_str, n);
        if !history_dir.join(&name).exists() {
            return name;
        }
    }
    format!("{}-{}.json", date_str, Local::now().timestamp_millis())
}

#[tauri::command]
pub fn save_to_history(state: serde_json::Value) -> Result<String, String> {
    let dir = ensure_data_dir()?;
    let history_dir = dir.join("history");
    let date_str = Local::now().format("%Y-%m-%d").to_string();
    let filename = next_history_filename(&history_dir, &date_str);
    write_json(&history_dir.join(&filename), &state)?;
    Ok(filename)
}

#[tauri::command]
pub fn list_history() -> Result<Vec<HistoryEntry>, String> {
    let dir = ensure_data_dir()?;
    let history_dir = dir.join("history");
    let mut entries: Vec<HistoryEntry> = Vec::new();

    let read_dir = match std::fs::read_dir(&history_dir) {
        Ok(rd) => rd,
        Err(_) => return Ok(entries),
    };

    for item in read_dir {
        let item = item.map_err(|e| e.to_string())?;
        let path = item.path();
        if path.extension().and_then(|e| e.to_str()) != Some("json") {
            continue;
        }
        let filename = path.file_name().unwrap().to_string_lossy().into_owned();
        if let Ok(val) = read_json(&path) {
            entries.push(HistoryEntry {
                filename,
                created_at: val["createdAt"].as_i64().unwrap_or(0),
                contract: val.get("contract").cloned(),
                declarer: val["dealer"].as_str().map(String::from),
            });
        }
    }

    entries.sort_by(|a, b| b.created_at.cmp(&a.created_at));
    Ok(entries)
}

#[tauri::command]
pub fn load_history_entry(filename: String) -> Result<serde_json::Value, String> {
    guard_filename(&filename)?;
    let dir = ensure_data_dir()?;
    read_json(&dir.join("history").join(&filename))
}

#[tauri::command]
pub fn delete_history_entry(filename: String) -> Result<(), String> {
    guard_filename(&filename)?;
    let dir = ensure_data_dir()?;
    let path = dir.join("history").join(&filename);
    if path.exists() {
        std::fs::remove_file(path).map_err(|e| e.to_string())?;
    }
    Ok(())
}
