export interface Message {
    id?: string;
    text: string;
    sender: 'user' | 'bot';
    timestamp: Date;
    isRead?: boolean;
  }
  
  export interface ChatSession {
    id: string;
    messages: Message[];
    userId?: string;
    createdAt: Date;
  }