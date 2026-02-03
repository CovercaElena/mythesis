import { Component, input } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ChatMessage } from '../../services/thesis.service';

@Component({
  selector: 'app-chat-message',
  standalone: true,
  imports: [CommonModule, DatePipe],
  template: `
    <div class="flex flex-col" [class.items-end]="isMe()" [class.items-start]="!isMe()">
        <div class="max-w-[80%] rounded-2xl px-4 py-2 text-sm shadow-sm transition-all"
            [class.bg-indigo-600]="isMe()"
            [class.text-white]="isMe()"
            [class.bg-white]="!isMe()"
            [class.text-slate-700]="!isMe()"
            [class.border]="!isMe()"
            [class.border-slate-200]="!isMe()">
            {{ message().text }}
        </div>
        <span class="text-[10px] text-slate-400 mt-1 px-1">{{ message().timestamp | date:'shortTime' }}</span>
    </div>
  `
})
export class ChatMessageComponent {
  message = input.required<ChatMessage>();
  isMe = input.required<boolean>();
}