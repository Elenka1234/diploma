import { Component, OnInit, OnDestroy, signal, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { ChatService } from './chat.service';
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styleUrls: ['./chat.component.scss']
})
export class ChatComponent implements OnInit, OnDestroy, AfterViewChecked {
  @ViewChild('messageContainer') private messageContainer!: ElementRef;

  messageText = '';

  get messages() {
    return this.chatService.messages$;
  }

  get isOpen() {
    return this.chatService.isOpen$;
  }

  get isLoading() {
    return this.chatService.isLoading$;
  }

  get hasUnread() {
    return this.chatService.hasUnread;
  }

  botGreetings = [
    "Интересуюсь историей завода Тяжмаш. Что вы можете рассказать?",
    "Какие экскурсии доступны в музее?",
    "Можно ли записаться на производственную экскурсию?",
    "Какие уникальные экспонаты есть в музее?"
  ];

  constructor(private chatService: ChatService) { }

  ngOnInit() {
    this.chatService.requestNotificationPermission();
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  ngOnDestroy() {
    this.chatService.closeChat();
    // if (this.messages().length > 0) {
    //   const clear = confirm('Очистить историю чата перед выходом?');
    //   if (clear) {
    //     this.chatService.clearHistory();
    //   }
    // }
  }

  toggleChat() {
    this.chatService.toggleChat();
  }

  sendMessage() {
    if (!this.messageText.trim()) return;

    this.chatService.sendMessage(this.messageText);
    this.messageText = '';

  }

  onKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  private scrollToBottom() {
    const container = this.messageContainer?.nativeElement;
    if (container) container.scrollTop = container.scrollHeight;

  }

  clearChat() {
    if (confirm('Очистить историю чата?')) {
      this.chatService.clearHistory();
    }
  }
}