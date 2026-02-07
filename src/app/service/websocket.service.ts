import { Injectable } from '@angular/core';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket';
import { Observable, Subject } from 'rxjs';
import { Message } from '../models/message.model';

@Injectable({
  providedIn: 'root'
})
export class WebsocketService {
  private socket$!: WebSocketSubject<any>;
  private messagesSubject = new Subject<Message>();

  public messages$ = this.messagesSubject.asObservable();

  constructor() {
    this.connect();
  }

  private connect() {
    const wsUrl = 'ws://localhost:3107';
    this.socket$ = webSocket({
      url: wsUrl,
    });

    this.socket$.subscribe({
      next: (message) => this.handleMessage(message),
      error: (error) => console.error('WebSocket error:', error)
    });
  }

  private handleMessage(message: any) {
    if (message.type === 'message') {
      const botMessage: Message = {
        text: message.content,
        sender: 'bot',
        timestamp: new Date(),
        isRead: false
      };
      this.messagesSubject.next(botMessage);
    }
  }

  sendMessage(text: string) {
    const userMessage: Message = {
      text,
      sender: 'user',
      timestamp: new Date()
    };

    this.socket$.next({
      type: 'message',
      content: text,
      timestamp: new Date().toISOString()
    });

    this.messagesSubject.next(userMessage);
  }

  disconnect() {
    if (this.socket$) {
      this.socket$.complete();
    }
  }
}