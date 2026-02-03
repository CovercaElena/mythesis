import { Component, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserRole } from '../services/thesis.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div class="max-w-5xl w-full">
        <div class="text-center mb-12 animate-fade-in-up">
          <div class="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 shadow-xl shadow-indigo-200 mb-6">
            <span class="text-3xl font-bold text-white">MT</span>
          </div>
          <h1 class="text-4xl font-bold text-slate-900 mb-4">Welcome to MyThesis</h1>
          <p class="text-lg text-slate-600 max-w-lg mx-auto">
            The digital platform for managing academic theses. Select a profile below to simulate a login and access the dashboard.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up" style="animation-delay: 0.1s">
          <!-- Coordinator -->
          <button (click)="login.emit('COORDINATOR')" class="group relative bg-white rounded-2xl p-8 border-2 border-slate-100 hover:border-indigo-600 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 text-left">
            <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl"></div>
            <div class="flex items-center justify-between mb-6">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Andrew" alt="Coordinator" class="w-20 h-20 rounded-full bg-slate-100 border-2 border-slate-50 group-hover:scale-105 transition-transform duration-300">
                <div class="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
                </div>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors">Andrew Miller</h3>
            <p class="text-sm font-bold text-indigo-600 uppercase tracking-wider mb-3">Coordinator</p>
            <p class="text-slate-500 text-sm leading-relaxed">Manage thesis proposals, supervise student progress, and grade final papers.</p>
          </button>

          <!-- Researcher -->
          <button (click)="login.emit('RESEARCHER')" class="group relative bg-white rounded-2xl p-8 border-2 border-slate-100 hover:border-purple-600 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 text-left">
             <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl"></div>
             <div class="flex items-center justify-between mb-6">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Helen" alt="Researcher" class="w-20 h-20 rounded-full bg-slate-100 border-2 border-slate-50 group-hover:scale-105 transition-transform duration-300">
                <div class="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
                </div>
             </div>
            <h3 class="text-xl font-bold text-slate-900 mb-1 group-hover:text-purple-600 transition-colors">Dr. Helen Wright</h3>
            <p class="text-sm font-bold text-purple-600 uppercase tracking-wider mb-3">Researcher</p>
            <p class="text-slate-500 text-sm leading-relaxed">Propose specialized research topics and collaborate on scientific theses.</p>
          </button>

          <!-- Student -->
          <button (click)="login.emit('STUDENT')" class="group relative bg-white rounded-2xl p-8 border-2 border-slate-100 hover:border-emerald-600 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 text-left">
             <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl"></div>
             <div class="flex items-center justify-between mb-6">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Mary" alt="Student" class="w-20 h-20 rounded-full bg-slate-100 border-2 border-slate-50 group-hover:scale-105 transition-transform duration-300">
                <div class="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
                </div>
             </div>
            <h3 class="text-xl font-bold text-slate-900 mb-1 group-hover:text-emerald-600 transition-colors">Mary Poppins</h3>
            <p class="text-sm font-bold text-emerald-600 uppercase tracking-wider mb-3">Student</p>
            <p class="text-slate-500 text-sm leading-relaxed">Browse available topics, apply for a thesis, and manage your progress.</p>
          </button>
        </div>
        
        <div class="mt-12 text-center">
            <p class="text-slate-400 text-sm">© 2024 MyThesis Platform. All rights reserved.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in-up {
      animation: fadeInUp 0.5s ease-out forwards;
    }
  `]
})
export class LoginComponent {
  login = output<UserRole>();
}