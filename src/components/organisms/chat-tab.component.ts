import { Component, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Thesis } from '../../services/thesis.service';
import { ChatMessageComponent } from '../molecules/chat-message.component';

@Component({
  selector: 'app-chat-tab',
  standalone: true,
  imports: [CommonModule, FormsModule, ChatMessageComponent],
  template: `
    @if (isAssigned()) {
        <div class="flex flex-col h-full">
            <div class="flex-1 space-y-4 mb-4 overflow-y-auto pr-2">
                @for (msg of thesis().messages; track msg.id) {
                    <app-chat-message [message]="msg" [isMe]="currentUserId() === msg.senderId" />
                } @empty {
                    <div class="text-center text-slate-400 text-sm mt-10">Start the conversation...</div>
                }
            </div>
            
            <!-- Input -->
            <div class="flex gap-2 pt-2 border-t border-slate-100">
                <input type="text" [(ngModel)]="newMessage" (keyup.enter)="onSend()" placeholder="Type a message..." 
                    class="flex-1 border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-shadow">
                <button (click)="onSend()" [disabled]="!newMessage()" class="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors">
                    Send
                </button>
            </div>
        </div>
    } @else {
            <div class="flex flex-col items-center justify-center h-full text-center p-8">
            <p class="text-slate-500">Messaging is only available for assigned theses.</p>
        </div>
    }
  `
})
export class ChatTabComponent {
  thesis = input.required<Thesis>();
  currentUserId = input.required<string>();
  isAssigned = input.required<boolean>();
  
  sendMessage = output<string>();

  newMessage = signal('');

  onSend() {
    if (this.newMessage()) {
        this.sendMessage.emit(this.newMessage());
        this.newMessage.set('');
    }
  }
}