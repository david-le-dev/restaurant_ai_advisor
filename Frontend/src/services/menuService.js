import { api } from "@/services/api";

export function getMenus() {
  return api.get("/api/menus/");
}

export function getMenuById(id) {
  return api.get(`/api/menus/${id}`);
}

export function createMenu(payload) {
  return api.post("/api/menus/", payload);
}

export function updateMenuById(id, payload) {
  return api.put(`/api/menus/${id}`, payload);
}

export function deleteMenuById(id) {
  return api.delete(`/api/menus/${id}`);
}
