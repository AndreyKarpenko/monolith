export interface Customer {
  id: number;
  first_name: string;
  last_name: string | null;
  email: string;
  phone: string | null;
  created_at: Date;
}
