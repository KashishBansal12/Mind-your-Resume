export interface ResumeData {
  id: string;
  resumeUrl: string;
  imageUrl: string;
  feedback: {
    ATS: { score: number; tips: string[] };
    summary: string;
    details?: any;
  };
}

// Save resume info
export const saveResume = (id: string, data: ResumeData) => {
  localStorage.setItem(`resume:${id}`, JSON.stringify(data));
};

// Load resume info
export const getResume = (id: string): ResumeData | null => {
  const data = localStorage.getItem(`resume:${id}`);
  return data ? JSON.parse(data) : null;
};
