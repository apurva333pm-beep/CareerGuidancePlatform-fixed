import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Auth Store
interface AuthState {
  isAuthenticated: boolean;
  user: {
    id: string;
    email: string;
    name?: string;
  } | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, confirmPassword: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      login: async (email: string, password: string) => {
        // Mock authentication - in real app, this would call an API
        if (email && password.length >= 6) {
          const user = {
            id: '1',
            email,
            name: email.split('@')[0]
          };
          set({ isAuthenticated: true, user });
          return true;
        }
        return false;
      },
      signup: async (email: string, password: string, confirmPassword: string) => {
        // Mock signup - in real app, this would call an API
        if (email && password.length >= 6 && password === confirmPassword) {
          const user = {
            id: '1',
            email,
            name: email.split('@')[0]
          };
          set({ isAuthenticated: true, user });
          return true;
        }
        return false;
      },
      logout: () => set({ isAuthenticated: false, user: null })
    }),
    {
      name: 'auth-storage'
    }
  )
);

// Onboarding Store
interface OnboardingState {
  introData: {
    name: string;
    age: string;
    educationLevel: string;
    interests: string[];
    careerDomains: string[];
  };
  careerData: {
    subjectPreferences: string[];
    strengths: string;
    weaknesses: string;
    careerGoals: string;
  };
  setIntroData: (data: Partial<OnboardingState['introData']>) => void;
  setCareerData: (data: Partial<OnboardingState['careerData']>) => void;
  reset: () => void;
}

const initialIntroData = {
  name: '',
  age: '',
  educationLevel: '',
  interests: [],
  careerDomains: []
};

const initialCareerData = {
  subjectPreferences: [],
  strengths: '',
  weaknesses: '',
  careerGoals: ''
};

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      introData: initialIntroData,
      careerData: initialCareerData,
      setIntroData: (data) =>
        set((state) => ({
          introData: { ...state.introData, ...data }
        })),
      setCareerData: (data) =>
        set((state) => ({
          careerData: { ...state.careerData, ...data }
        })),
      reset: () =>
        set({
          introData: initialIntroData,
          careerData: initialCareerData
        })
    }),
    {
      name: 'onboarding-storage'
    }
  )
);

// Feedback Store
interface FeedbackState {
  feedback: Array<{
    id: string;
    rating: number;
    comment: string;
    timestamp: number;
  }>;
  addFeedback: (rating: number, comment: string) => void;
}

export const useFeedbackStore = create<FeedbackState>()(
  persist(
    (set) => ({
      feedback: [],
      addFeedback: (rating, comment) =>
        set((state) => ({
          feedback: [
            ...state.feedback,
            {
              id: Date.now().toString(),
              rating,
              comment,
              timestamp: Date.now()
            }
          ]
        }))
    }),
    {
      name: 'feedback-storage'
    }
  )
);