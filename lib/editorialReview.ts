export const reviewStatuses = ["New", "Follow up", "Ready for publication"] as const;
export type Review = {
  status: typeof reviewStatuses[number];
  permissionsChecked: boolean;
  notes: string;
};

export interface Submission {
  id: string;
  title: string;
  email: string;
  country: string;
  category: string;
  content: string;
  received: string;
  tags: string;
  permissionConfirmed?: boolean;
  media: { filename: string; originalName: string; type: string; bytes: number }[];
  review: Review;
}
