import { API_CONFIG } from "../config.js";
import { getAccessToken } from "../utils/auth.js";

const ENDPOINTS = {
  LOGIN: `${API_CONFIG.BASE_URL}/login`,
  LIST_QUESTIONS: `${API_CONFIG.BASE_URL}/analysis-questions`,
  LIST_TOPICS: `${API_CONFIG.BASE_URL}/topics`,
  DELETE_QUESTION: (id) => `${API_CONFIG.BASE_URL}/questions/${id}`,
  QUESTIONS: `${API_CONFIG.BASE_URL}/questions`,
  QUESTION_DETAIL: (id) => `${API_CONFIG.BASE_URL}/questions/${id}`,
  AUGMENTED_QUESTION: (id) => `${API_CONFIG.BASE_URL}/augment/${id}`,
  ROOMS: `${API_CONFIG.BASE_URL}/rooms`,
  DELETE_ROOM: (id) => `${API_CONFIG.BASE_URL}/rooms/${id}`,
};

export async function loginUser({ email, password }) {
  const response = await fetch(ENDPOINTS.LOGIN, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    try {
      const errorData = await response.json();
      throw new Error(errorData.message || "Login gagal. Silakan coba lagi.");
    } catch (e) {
      if (response.status === 400 || response.status === 401) {
        throw new Error("Email atau password yang Anda masukkan salah.");
      }
      throw new Error(
        `Terjadi kesalahan pada server (Status: ${response.status})`
      );
    }
  }

  return response.json();
}

export async function getQuestions(params = {}) {
  const query = new URLSearchParams(params).toString();

  const response = await fetch(`${ENDPOINTS.LIST_QUESTIONS}?${query}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${getAccessToken()}`,
    },
  });

  const responseJson = await response.json();

  if (!response.ok) {
    throw new Error(responseJson.message || "Gagal memuat daftar soal");
  }

  return responseJson;
}

export async function getTopics(params = {}) {
  const query = new URLSearchParams(params).toString();

  const response = await fetch(`${ENDPOINTS.LIST_TOPICS}?${query}`, {
    method: "GET",
    headers: { Authorization: `Bearer ${getAccessToken()}` },
  });

  const contentType = response.headers.get("content-type");
  if (!contentType || !contentType.includes("application/json")) {
    throw new Error("Endpoint Topik tidak ditemukan (404) atau Server Error.");
  }

  const responseJson = await response.json();
  if (!response.ok)
    throw new Error(responseJson.message || "Gagal memuat topik");

  return responseJson;
}

export async function deleteQuestion(id) {
  const response = await fetch(`${ENDPOINTS.DELETE_QUESTION(id)}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${getAccessToken()}`,
    },
  });

  const responseJson = await response.json();

  if (!response.ok) {
    throw new Error(responseJson.message || "Gagal menghapus soal");
  }

  return responseJson;
}

export async function getQuestionById(id) {
  const response = await fetch(ENDPOINTS.QUESTION_DETAIL(id), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${getAccessToken()}`,
    },
  });

  const responseJson = await response.json();

  if (!response.ok) {
    throw new Error(responseJson.message || "Gagal memuat detail soal");
  }

  return responseJson;
}

export async function createQuestion(formData) {
  const response = await fetch(ENDPOINTS.QUESTIONS, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getAccessToken()}`,
    },
    body: formData,
  });

  const responseJson = await response.json();

  if (!response.ok) {
    throw new Error(responseJson.message || "Gagal membuat soal");
  }

  return responseJson;
}

export async function updateQuestion(id, formData) {
  const response = await fetch(ENDPOINTS.QUESTION_DETAIL(id), {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${getAccessToken()}`,
    },
    body: formData,
  });

  const responseJson = await response.json();

  if (!response.ok) {
    throw new Error(responseJson.message || "Gagal memperbarui soal");
  }

  return responseJson;
}


export async function augmentQuestion(questionId, targetLevel) {
  const response = await fetch(`${ENDPOINTS.AUGMENTED_QUESTION(questionId)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getAccessToken()}`,
    },
    body: JSON.stringify({ target_level: targetLevel }),
  });

  const responseJson = await response.json();

  if (!response.ok) {
    throw new Error(responseJson.message || "Gagal melakukan augmentasi soal.");
  }

  return responseJson;
}

export async function getRooms(params = {}) {
  const query = new URLSearchParams(params).toString();
  const response = await fetch(`${ENDPOINTS.ROOMS}?${query}`, {
    method: "GET",
    headers: { Authorization: `Bearer ${getAccessToken()}` },
  });

  const responseJson = await response.json();
  if (!response.ok)
    throw new Error(responseJson.message || "Gagal memuat room");
  return responseJson;
}

export async function createRoom(payload) {
  const response = await fetch(ENDPOINTS.ROOMS, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getAccessToken()}`,
    },
    body: JSON.stringify(payload),
  });

  const responseJson = await response.json();
  if (!response.ok)
    throw new Error(responseJson.message || "Gagal membuat room");
  return responseJson;
}

export async function deleteRoom(id) {
  const response = await fetch(ENDPOINTS.DELETE_ROOM(id), {
    method: "DELETE",
    headers: { Authorization: `Bearer ${getAccessToken()}` },
  });

  const responseJson = await response.json();
  if (!response.ok)
    throw new Error(responseJson.message || "Gagal menghapus room");
  return responseJson;
}
