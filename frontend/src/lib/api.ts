import axios from "axios";
import type {
  ChatMessage,
  User,
  AuthResponse,
  LoginCredentials,
  SignupCredentials,
  QuestionnaireAnswer,
} from "@/types/api";

// Single axios instance using Vite proxy: /api -> backend
const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

// Generic GET request helper
export const getData = async <T>(endpoint: string): Promise<T> => {
  const res = await api.get<T>(endpoint);
  return res.data;
};

// HR AI query API
export const sendHRQuery = async (question: string): Promise<{ answer: string }> => {
  const res = await api.post<{ answer: string }>("/ai/ask_ai", { question });
  return res.data;
};

// Auth API wrappers
export const authAPI = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const res = await api.post<AuthResponse>("/auth/login", credentials);
    return res.data;
  },
  async signup(credentials: SignupCredentials): Promise<AuthResponse> {
    const res = await api.post<AuthResponse>("/auth/signup", credentials);
    return res.data;
  },
  async logout(): Promise<void> {
    await api.post("/auth/logout");
  },
  async getCurrent(): Promise<User> {
    const res = await api.get<User>("/auth/me");
    return res.data;
  },
};

// Chat API used by ChatPage
export const chatAPI = {
  async sendMessage(payload: { message: string }): Promise<{ response: string }> {
    const res = await api.post<{ answer: string }>("/ai/ask_ai", { question: payload.message });
    return { response: res.data.answer };
  },
  async fetchMessages(): Promise<ChatMessage[]> {
    // Placeholder: no persistent chat storage yet
    return [];
  },
};

// Questionnaire API
export const questionnaireAPI = {
  async submitQuestionnaire(answers: QuestionnaireAnswer[]) {
    const res = await api.post("/questionnaire/submit", { answers });
    return res.data;
  },
  async getQuestions() {
    const res = await api.get("/questionnaire");
    return res.data;
  },
};

export { User, AuthResponse, LoginCredentials, SignupCredentials, QuestionnaireAnswer };
export default api;
