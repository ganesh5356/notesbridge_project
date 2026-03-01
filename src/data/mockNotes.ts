export type ResourceType = 'Notes' | 'PYQ' | 'Video' | 'Book';
export type Department = 'CSE' | 'ECE' | 'MECH' | 'CIVIL' | 'All';

export interface Note {
  id: string;
  title: string;
  subject: string;
  department: Department;
  semester: number;
  type: ResourceType;
  uploadedBy: string;
  uploadedByEmail?: string; // email used for reliable ownership check
  downloads: number;
  rating: number;
  date: string;
  fileUrl?: string;   // base64 data URL of the uploaded file
  fileName?: string;  // original filename for download
}

export const mockNotes: Note[] = [];
