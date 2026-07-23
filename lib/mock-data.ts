export const termLabels = [
  "Seq 1",
  "Seq 2",
  "Seq 3",
  "Seq 4",
  "Seq 5",
  "Seq 6",
];

export const schoolAverage = [18.8, 11.2, 13.7, 16.3, 14.4, 16.1];
export const nationalBenchmark = [12.4, 8.5, 14.5, 8.2, 13.3, 9.6];

export const performanceBands = [
  { name: "Excellent", value: 128, color: "#0133FF" }, // primary
  { name: "Bon", value: 241, color: "#708DFF" }, // chart-success
  { name: "Moyen", value: 356, color: "#335CFF" }, // chart-info
  { name: "En difficulté", value: 97, color: "#C2CEFF" }, // warn-500
];

export type SubjectRow = {
  subject: string;
  teacher: string;
  average: number;
  passRate: number;
  trend: number; // pp change vs last term
  atRisk: number;
};

export const subjectRows: SubjectRow[] = [
  { subject: "Mathematics", teacher: "N. Ateba", average: 12.4, passRate: 68, trend: 2.1, atRisk: 21 },
  { subject: "Physics", teacher: "C. Mbarga", average: 11.1, passRate: 59, trend: -1.4, atRisk: 27 },
  { subject: "French", teacher: "S. Ekani", average: 14.2, passRate: 82, trend: 0.6, atRisk: 9 },
  { subject: "English", teacher: "A. Fouda", average: 13.8, passRate: 79, trend: 1.8, atRisk: 12 },
  { subject: "Chemistry", teacher: "R. Owona", average: 10.6, passRate: 54, trend: -2.3, atRisk: 31 },
  { subject: "History-Geo", teacher: "M. Biya", average: 13.1, passRate: 74, trend: 0.9, atRisk: 15 },
  { subject: "Biology", teacher: "J. Nkoa", average: 12.9, passRate: 71, trend: 1.2, atRisk: 18 },
];