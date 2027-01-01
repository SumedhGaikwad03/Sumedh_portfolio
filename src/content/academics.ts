export interface EducationInfo {
  school: string;
  degree: string;
  honors: string;
  period: string;
  cgpa: string;
  sgpa: string;
}

export interface CertificationInfo {
  title: string;
  issuer: string;
  period: string;
  verifyUrl: string;
}

export const educationInfo: EducationInfo = {
  school: "Savitribai Phule Pune University",
  degree: "B.E. Computer Engineering",
  honors: "Honors: AI & ML",
  period: "Nov 2022 – Jun 2026",
  cgpa: "8.83",
  sgpa: "9.47",
};

export const certificationInfo: CertificationInfo = {
  title: "Full Stack Web Development",
  issuer: "upGrad",
  period: "2024 – 2025",
  verifyUrl: "https://upgrad.certificate.givemycertificate.com/c/2d5285df-4327-4f58-be58-8c063383a459",
};
