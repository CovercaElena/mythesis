import { Component, inject, signal, computed } from '@angular/core';
import { trigger, transition, style, animate } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ThesisService, UserRole } from './services/thesis.service';
import { ThesisCardComponent } from './components/thesis-card.component';
import { ThesisDetailComponent } from './components/thesis-detail.component';
import { CreateThesisModalComponent } from './components/create-thesis-modal.component';
import { ApplyModalComponent } from './components/apply-modal.component';
import { NotificationToastComponent } from './components/ui/notification-toast.component';
import { ConfirmationDialogComponent } from './components/ui/confirmation-dialog.component';
import { LoginComponent } from './components/login.component';
import { SkeletonCardComponent } from './components/ui/skeleton-card.component';
import { EmptyStateComponent } from './components/ui/empty-state.component';
import { ConfirmationDialogService } from './services/confirmation-dialog.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ThesisCardComponent,
    ThesisDetailComponent,
    CreateThesisModalComponent,
    ApplyModalComponent,
    NotificationToastComponent,
    NotificationToastComponent,
    ConfirmationDialogComponent,
    ConfirmationDialogComponent,
    SkeletonCardComponent,
    EmptyStateComponent,
    LoginComponent
  ],
  templateUrl: './app.component.html',
  animations: [
    trigger('fadeAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(10px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class AppComponent {
  private thesisService = inject(ThesisService);
  private confirmationService = inject(ConfirmationDialogService);

  // UI State
  isLoggedIn = signal(false);
  showCreateModal = signal(false);
  showApplyModal = signal(false);
  activeView = signal<'dashboard' | 'detail'>('dashboard');
  selectedThesisId = signal<string | null>(null);
  isLoading = signal(false);

  // Filters
  searchQuery = signal('');
  statusFilter = signal<'ALL' | 'OPEN' | 'PENDING' | 'IN_PROGRESS' | 'FINISHED' | 'PROPOSED'>('ALL');

  // Temporary storage for the thesis ID being applied to (via card button)
  private selectedThesisIdForApplication = signal<string | null>(null);

  // Data Exposure
  currentUser = this.thesisService.currentUser;

  // Get full thesis object for Detail View
  selectedThesis = computed(() => {
    const id = this.selectedThesisId();
    return id ? this.thesisService.theses().find(t => t.id === id) : undefined;
  });

  // Dashboard List
  displayedTheses = computed(() => {
    const role = this.currentUser().role;
    const all = this.thesisService.theses();
    const userId = this.currentUser().id;
    const query = this.searchQuery().toLowerCase();
    const status = this.statusFilter();

    let filtered = all;

    // 1. Role-based filtering
    if (role === 'COORDINATOR' || role === 'RESEARCHER') {
      filtered = all.filter(t => t.proposerId === userId || t.status === 'PROPOSED');
    } else {
      // Students see Available + Their Applications + Their Assigned Theses
      filtered = all.filter(t =>
        t.status === 'OPEN' || t.candidateId === userId
      );
    }

    // 2. Search Query
    if (query) {
      filtered = filtered.filter(t =>
        t.title.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query) ||
        t.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // 3. Status Filter
    if (status !== 'ALL') {
      filtered = filtered.filter(t => t.status === status);
    }

    return filtered;
  });

  // Stats Logic
  activeCount = computed(() => this.displayedTheses().length);
  pendingCount = computed(() => this.displayedTheses().filter(t => t.status === 'PENDING').length);
  assignedCount = computed(() => this.displayedTheses().filter(t => ['IN_PROGRESS', 'FINISHED'].includes(t.status)).length);

  // Auth
  handleLogin(role: UserRole) {
    this.thesisService.switchRole(role);
    this.isLoggedIn.set(true);
    this.thesisService.switchRole(role);
    this.isLoggedIn.set(true);
    this.activeView.set('dashboard');
    this.simulateLoading();
    window.scrollTo(0, 0);
  }

  handleLogout() {
    this.isLoggedIn.set(false);
    this.selectedThesisId.set(null);
  }

  // Navigation
  viewThesisDetail(id: string) {
    this.selectedThesisId.set(id);
    this.activeView.set('detail');
    window.scrollTo(0, 0);
  }

  goBackToDashboard() {
    this.selectedThesisId.set(null);
    this.activeView.set('dashboard');
  }

  // Actions
  switchRole(role: UserRole) {
    this.thesisService.switchRole(role);
    this.goBackToDashboard(); // Reset view on role switch
    this.simulateLoading();
  }

  openCreateModal() {
    this.showCreateModal.set(true);
  }

  handleCreateThesis(data: any) {
    this.thesisService.addThesis(data);
    this.showCreateModal.set(false);
  }

  handleOpenApply(thesisId: string) {
    this.selectedThesisIdForApplication.set(thesisId);
    this.showApplyModal.set(true);
  }

  handleStudentSubmitApplication(motivation: string) {
    const thesisId = this.selectedThesisIdForApplication();
    if (thesisId) {
      this.thesisService.applyForThesis(thesisId, motivation);
    }
    this.showApplyModal.set(false);
    this.selectedThesisIdForApplication.set(null);
  }

  handleProfessorAccept(thesisId: string) {
    this.thesisService.acceptApplication(thesisId);
  }

  handleProfessorReject(thesisId: string) {
    this.confirmationService.confirm({
      title: 'Reject Application',
      message: 'Are you sure you want to reject this application? This action cannot be undone.',
      confirmText: 'Reject Application',
      type: 'danger'
    }).then(confirmed => {
      if (confirmed) {
        this.thesisService.rejectApplication(thesisId);
      }
    });
  }

  handleAcceptProposal(thesisId: string) {
    this.confirmationService.confirm({
      title: 'Accept Supervision',
      message: 'Are you sure checking this proposal? You will become the coordinator for this thesis.',
      confirmText: 'Accept Supervision',
      type: 'info'
    }).then(confirmed => {
      if (confirmed) {
        this.thesisService.acceptProposal(thesisId);
      }
    });
  }

  private simulateLoading() {
    this.isLoading.set(true);
    setTimeout(() => {
      this.isLoading.set(false);
    }, 50);// 1.5s delay to show off the skeleton
  }
}