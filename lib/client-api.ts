async function uploadViaFormData(files: File[]): Promise<string[]> {
  const formData = new FormData();
  files.forEach((file) => formData.append("files", file));

  const res = await fetch("/api/upload", {
    method: "POST",
    body: formData,
    credentials: "same-origin",
  });

  const data = (await res.json().catch(() => ({}))) as {
    urls?: string[];
    error?: string;
  };

  if (!res.ok) {
    throw new Error(data.error || "上传失败");
  }

  return data.urls || [];
}

export async function uploadFiles(files: File[]): Promise<string[]> {
  return uploadViaFormData(files);
}

async function jsonFetch<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...options,
    credentials: "same-origin",
    headers: {
      ...(options?.body instanceof FormData
        ? {}
        : { "Content-Type": "application/json" }),
      ...options?.headers,
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "请求失败" }));
    throw new Error((err as { error?: string }).error || "请求失败");
  }

  return res.json() as Promise<T>;
}

export const api = {
  admin: {
    me: () => jsonFetch<{ isAdmin: boolean }>("/api/admin/me"),
    login: (password: string) =>
      jsonFetch<{ success: boolean }>("/api/admin/login", {
        method: "POST",
        body: JSON.stringify({ password }),
      }),
    logout: () =>
      jsonFetch<{ success: boolean }>("/api/admin/logout", {
        method: "POST",
      }),
  },
  site: {
    get: () => jsonFetch<import("@/types").SiteSettings>("/api/site"),
    update: (data: Partial<import("@/types").SiteSettings>) =>
      jsonFetch<import("@/types").SiteSettings>("/api/site", {
        method: "PUT",
        body: JSON.stringify(data),
      }),
  },
  series: {
    list: () => jsonFetch<import("@/types").PhotoSeries[]>("/api/series"),
    get: (idOrSlug: string) =>
      jsonFetch<import("@/types").PhotoSeries>(`/api/series/${idOrSlug}`),
    create: (data: Omit<import("@/types").PhotoSeries, "id" | "slug" | "createdAt" | "updatedAt">) =>
      jsonFetch<import("@/types").PhotoSeries>("/api/series", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (idOrSlug: string, data: Partial<import("@/types").PhotoSeries>) =>
      jsonFetch<import("@/types").PhotoSeries>(`/api/series/${idOrSlug}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (idOrSlug: string) =>
      jsonFetch<{ ok: boolean }>(`/api/series/${idOrSlug}`, { method: "DELETE" }),
    incrementView: (slug: string) =>
      jsonFetch<{ views: number }>(`/api/series/${slug}/view`, { method: "POST" }),
    like: (slug: string) =>
      jsonFetch<{ liked: boolean; likes: number }>(`/api/series/${slug}/like`, {
        method: "POST",
      }),
    unlike: (slug: string) =>
      jsonFetch<{ liked: boolean; likes: number }>(`/api/series/${slug}/like`, {
        method: "DELETE",
      }),
  },
  inspiration: {
    list: () => jsonFetch<import("@/types").InspirationItem[]>("/api/inspiration"),
    create: (data: Omit<import("@/types").InspirationItem, "id" | "createdAt" | "updatedAt">) =>
      jsonFetch<import("@/types").InspirationItem>("/api/inspiration", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: string, data: Partial<import("@/types").InspirationItem>) =>
      jsonFetch<import("@/types").InspirationItem>(`/api/inspiration/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      jsonFetch<{ ok: boolean }>(`/api/inspiration/${id}`, { method: "DELETE" }),
  },
  photographers: {
    list: () => jsonFetch<import("@/types").Photographer[]>("/api/photographers"),
    get: (id: string) =>
      jsonFetch<import("@/types").Photographer>(`/api/photographers/${id}`),
    create: (data: Omit<import("@/types").Photographer, "id" | "slug" | "createdAt" | "updatedAt">) =>
      jsonFetch<import("@/types").Photographer>("/api/photographers", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: string, data: Partial<import("@/types").Photographer>) =>
      jsonFetch<import("@/types").Photographer>(`/api/photographers/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      jsonFetch<{ ok: boolean }>(`/api/photographers/${id}`, { method: "DELETE" }),
  },
  notebook: {
    list: () => jsonFetch<import("@/types").NotebookProject[]>("/api/notebook"),
    get: (id: string) =>
      jsonFetch<import("@/types").NotebookProject>(`/api/notebook/${id}`),
    create: (data: Omit<import("@/types").NotebookProject, "id" | "slug" | "createdAt" | "updatedAt">) =>
      jsonFetch<import("@/types").NotebookProject>("/api/notebook", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: string, data: Partial<import("@/types").NotebookProject>) =>
      jsonFetch<import("@/types").NotebookProject>(`/api/notebook/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      jsonFetch<{ ok: boolean }>(`/api/notebook/${id}`, { method: "DELETE" }),
  },
  guestbook: {
    list: () => jsonFetch<import("@/types").GuestbookEntry[]>("/api/guestbook"),
    create: (data: { name?: string; message: string; website?: string }) =>
      jsonFetch<{ success: boolean }>("/api/guestbook", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    listPending: () =>
      jsonFetch<import("@/types").GuestbookEntry[]>("/api/admin/guestbook/pending"),
    approve: (id: string) =>
      jsonFetch<import("@/types").GuestbookEntry>(
        `/api/admin/guestbook/${id}/approve`,
        { method: "POST" }
      ),
    reject: (id: string) =>
      jsonFetch<import("@/types").GuestbookEntry>(
        `/api/admin/guestbook/${id}/reject`,
        { method: "POST" }
      ),
  },
};
