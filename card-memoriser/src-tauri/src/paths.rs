use std::path::PathBuf;

/// Returns the app data directory (~/.bridge-tracker/), creating it if needed.
pub fn ensure_data_dir() -> Result<PathBuf, String> {
    let home = dirs::home_dir().ok_or_else(|| "Cannot find home directory".to_string())?;
    let dir = home.join(".bridge-tracker");
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    std::fs::create_dir_all(dir.join("history")).map_err(|e| e.to_string())?;
    Ok(dir)
}
