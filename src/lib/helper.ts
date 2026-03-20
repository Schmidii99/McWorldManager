import { exists } from "@tauri-apps/api/fs";
import { invoke } from "@tauri-apps/api/tauri";

export function atobUTF8(str: string) {
  return decodeURIComponent(atob(str).split('').map(function(c) {
    return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
  }).join(''));
}

// returns a object
export async function decodeNbtFile(path: string): Promise<object> {
  if (!(await exists(path))) {
      return {};
  }

  let contents: string = await invoke("deserialize_nbt_file", {path: path});

  return JSON.parse(contents);
}