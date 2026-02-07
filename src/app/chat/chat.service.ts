import { Injectable, signal, computed } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { WebsocketService } from '../service/websocket.service';
import { Message, ChatSession } from '../models/message.model';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private messages = signal<Message[]>([]);
  private isOpen = signal<boolean>(false);
  private isLoading = signal<boolean>(false);

  messages$ = computed(() => this.messages());
  isOpen$ = computed(() => this.isOpen());
  isLoading$ = computed(() => this.isLoading());
  hasUnread = computed(() =>
    this.messages().some(m => m.sender === 'bot' && !m.isRead)
  );

  constructor(private websocketService: WebsocketService) {  
    // this.loadLocalHistory();
    websocketService.messages$.subscribe(message => {
      this.addMessage(message);
      if (!this.isOpen()) {
        this.showNotification(message);
      }
    });
  }

  private showNotification(message: Message) {
    if ('Notification' in window && Notification.permission === 'granted') {
      if (message.sender === 'bot' && !message.isRead) {
        new Notification('Новое сообщение от бота', {
          body: message.text,
          icon: '/assets/bot-icon.png'
        });
      }
    }
  }
  
  // private loadLocalHistory() {
  // const saved = localStorage.getItem('chat_history');
  // if (saved) {
  //   try {
  //     const messages: Message[] = JSON.parse(saved);
  //     this.messages.set(messages.map(msg => ({
  //       ...msg,
  //       timestamp: new Date(msg.timestamp)
  //     })));
  //   } catch (e) {
  //     console.error('Failed to load chat history:', e);
  //   }
  // }
  // }

  openChat() {
    this.isOpen.set(true);
    this.markAllAsRead();
  }

  closeChat() {
    this.isOpen.set(false);
  }

  toggleChat() {
    this.isOpen.update(value => !value);
    if (this.isOpen()) {
      this.markAllAsRead();
    }
  }

  sendMessage(text: string) {
    if (!text.trim()) return;

    this.websocketService.sendMessage(text);
    this.saveToLocalStorage();
  }

  private addMessage(message: Message) {
    this.messages.update(messages => [...messages, message]);
    this.saveToLocalStorage();
  }

  private saveToLocalStorage() {
    localStorage.setItem('chat_history', JSON.stringify(this.messages()));
  }

  clearHistory() {
    this.messages.set([]);
    localStorage.removeItem('chat_history');
    localStorage.removeItem('chat_session_id');
  }

  private markAllAsRead() {
    this.messages.update(messages =>
      messages.map(msg => ({ ...msg, isRead: true }))
    );
    this.saveToLocalStorage();
  }

  requestNotificationPermission() {
    if ('Notification' in window) {
      if (Notification.permission === 'default') {
        Notification.requestPermission().then(permission => {
          if (permission === 'granted') {
            console.log('Уведомления разрешены');
          }
        });
      }
    }
  }
}