export const routes = { home: "/", introduction: "/introduction/", videos: "/videos/", category: (id: string) => `/shortcuts/${id}/` };
export const normalizePath = (path: string) => path.replace(/\/+$/, "") || "/";
