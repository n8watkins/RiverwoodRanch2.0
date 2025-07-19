// Document types for the records system
export interface Document {
  id: number;
  title: string;
  type: string;
  description: string;
  fileName: string;
  fileContent: string;
  uploadDate: string;
  visibility: 'public' | 'protected' | 'admin';
  archived: boolean;
}

// Board Member interface
export interface BoardMember {
  id: number;
  name: string;
  position: string;
  email: string;
  phone: string;
}

// Mock records data - replace URLs with your Google Drive/Docs links
export const mockRecords: Document[] = [
  {
    id: 1,
    title: "Annual HOA Meeting Minutes",
    type: "minutes",
    description: "Minutes from the annual homeowners association meeting",
    fileName: "annual_meeting_minutes.pdf",
    fileContent: "https://drive.google.com/file/d/YOUR_FILE_ID/view",
    uploadDate: "2025-04-15T16:21:36.746Z",
    visibility: "public",
    archived: false
  },
  {
    id: 2,
    title: "Ranch Bylaws Record",
    type: "bylaw",
    description: "Official bylaws for Riverwood Ranch",
    fileName: "ranch_bylaws.pdf",
    fileContent: "https://drive.google.com/file/d/YOUR_FILE_ID/view",
    uploadDate: "2025-04-15T16:21:36.746Z",
    visibility: "protected",
    archived: false
  },
  {
    id: 3,
    title: "Property Map",
    type: "map",
    description: "Map of all properties in the Riverwood Ranch community",
    fileName: "property_map.pdf",
    fileContent: "https://drive.google.com/file/d/YOUR_FILE_ID/view",
    uploadDate: "2025-04-15T16:21:36.746Z",
    visibility: "public",
    archived: false
  },
  {
    id: 4,
    title: "Financial Statement 2023",
    type: "financial",
    description: "Annual financial statement for the year 2023",
    fileName: "financial_2023.pdf",
    fileContent: "https://drive.google.com/file/d/YOUR_FILE_ID/view",
    uploadDate: "2025-04-15T16:21:36.746Z",
    visibility: "admin",
    archived: false
  },
  {
    id: 5,
    title: "Community Event Schedule",
    type: "schedule",
    description: "Schedule of upcoming community events",
    fileName: "event_schedule.pdf",
    fileContent: "https://drive.google.com/file/d/YOUR_FILE_ID/view",
    uploadDate: "2025-04-15T16:21:36.746Z",
    visibility: "public",
    archived: false
  }
];

// Passcode for the ranch portal
export const RANCH_PASSCODE = "RiverwoodRanch2025";

export const documentTypes = [
  { value: "agreement", label: "Agreement" },
  { value: "bylaw", label: "Bylaw" },
  { value: "financial", label: "Financial Document" },
  { value: "minutes", label: "Meeting Minutes" },
  { value: "map", label: "Property Map" },
  { value: "schedule", label: "Schedule" },
  { value: "other", label: "Other" },
];

export const contactSubjects = [
  { value: "road_maintenance", label: "Road Maintenance" },
  { value: "documents", label: "Documents & Records" },
  { value: "payments", label: "Dues & Payments" },
  { value: "property", label: "Property Inquiries" },
  { value: "board", label: "Board Matters" },
  { value: "other", label: "Other" },
];

// Contact form schema - for form validation
import { z } from "zod";

export const insertContactSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  address: z.string().optional(),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(1, "Message is required"),
  isPropertyOwner: z.boolean().default(false),
  joinEmailChain: z.boolean().default(false),
});
