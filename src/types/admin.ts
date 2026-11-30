export type UserRole = 'ADMINISTRATOR' | 'NETWORK_ENGINEER' | 'OPERATOR' | 'VIEWER';

export interface UserItem {
  id: number;
  username: string;
  full_name: string;
  email: string;
  role: UserRole;
  is_active: number | boolean;
  created_at: string;
  last_login?: string | null;
}

export interface CreateUserPayload {
  username: string;
  full_name: string;
  email: string;
  password?: string;
  role: UserRole;
}

export interface SystemSettings {
  id?: number;
  user_name: string;
  user_role: string;
  user_email: string;
  email_recipients: string;
  telegram_bot_token: string;
  telegram_chat_id: string;
  notification_service?: {
    email_configured: boolean;
    telegram_configured: boolean;
    mode: string;
  };
}

export interface ActivityLogItem {
  id: number;
  action: string;
  description: string;
  created_at: string;
}
