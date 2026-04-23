mod commands;
mod paths;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_window_state::Builder::default().build())
        .invoke_handler(tauri::generate_handler![
            commands::storage::get_data_dir,
            commands::storage::load_config,
            commands::storage::save_config,
            commands::storage::load_current_game,
            commands::storage::save_current_game,
            commands::storage::clear_current_game,
            commands::storage::save_to_history,
            commands::storage::list_history,
            commands::storage::load_history_entry,
            commands::storage::delete_history_entry,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
