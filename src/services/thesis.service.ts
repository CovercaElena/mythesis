import { Injectable, signal, computed, inject } from '@angular/core';
import { NotificationService } from './notification.service';

export type UserRole = 'COORDINATOR' | 'RESEARCHER' | 'STUDENT';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar: string;
}

export interface ThesisDocument {
  id: string;
  name: string;
  type: 'REPORT' | 'REQUEST' | 'resource' | 'FINAL_PAPER';
  url: string;
  uploadedBy: string; // user id
  uploadedAt: Date;
  isPrivate: boolean; // if true, only visible to student and coordinator (not public profile)
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: Date;
}

export interface TimelineEvent {
  stage: 'PROPOSAL' | 'RESEARCH' | 'IMPLEMENTATION' | 'REVIEW' | 'DEFENSE';
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
  date?: Date;
}

export interface EvaluationCriterion {
  name: string;
  weight: number; // 0.1 to 1.0
  score: number; // 1-10
}

export interface ThesisEvaluation {
  criteria: EvaluationCriterion[];
  finalGrade: number;
  generalFeedback: string;
  submittedAt: Date;
}

export interface ThesisTask {
  id: string;
  text: string;
  deadline?: Date;
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  assignedAt: Date;
}

export interface Thesis {
  id: string;
  title: string;
  description: string;
  type: 'Bachelor' | 'Dissertation' | 'PhD';
  proposerId: string;
  proposerName: string;
  proposerRole: UserRole;

  // Status Flow
  status: 'OPEN' | 'PENDING' | 'IN_PROGRESS' | 'FINISHED' | 'ARCHIVED' | 'PROPOSED';

  candidateId?: string;
  candidateName?: string;
  candidateMotivation?: string;

  tags: string[];

  // Workspace Data
  documents: ThesisDocument[];
  messages: ChatMessage[];
  timeline: TimelineEvent[];
  tasks: ThesisTask[];

  // Evaluation
  evaluation?: ThesisEvaluation;
}

@Injectable({
  providedIn: 'root'
})
export class ThesisService {
  private notificationService = inject(NotificationService);

  // Mock Current User State
  readonly currentUser = signal<User>({
    id: 'coord1',
    name: 'Assoc. Prof. Andrew Miller',
    role: 'COORDINATOR',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Andrew'
  });

  // Mock Data Store
  private readonly _theses = signal<Thesis[]>([
    {
      id: 't1',
      title: 'Genetic Algorithms in Urban Traffic Optimization',
      description: 'This thesis proposes the development of an intelligent traffic light system using evolutionary algorithms to reduce congestion.',
      type: 'Bachelor',
      proposerId: 'coord1',
      proposerName: 'Assoc. Prof. Andrew Miller',
      proposerRole: 'COORDINATOR',
      status: 'OPEN',
      tags: ['AI', 'Smart City'],
      documents: [],
      messages: [],
      tasks: [],
      timeline: [
        { stage: 'PROPOSAL', status: 'COMPLETED', date: new Date() },
        { stage: 'RESEARCH', status: 'PENDING' },
        { stage: 'IMPLEMENTATION', status: 'PENDING' },
        { stage: 'REVIEW', status: 'PENDING' },
        { stage: 'DEFENSE', status: 'PENDING' }
      ]
    },
    {
      id: 't2',
      title: 'IoT System Security using Blockchain',
      description: 'Analysis and implementation of a decentralized security layer for vulnerable IoT devices.',
      type: 'Dissertation',
      proposerId: 'coord1',
      proposerName: 'Assoc. Prof. Andrew Miller',
      proposerRole: 'COORDINATOR',
      status: 'IN_PROGRESS', // Already assigned mock
      candidateId: 'stud2',
      candidateName: 'Mary Poppins',
      candidateMotivation: 'I love cryptography.',
      tags: ['Security', 'Blockchain'],
      documents: [
        {
          id: 'd1', name: 'Initial_Proposal.pdf', type: 'REQUEST',
          url: '#', uploadedBy: 'stud2', uploadedAt: new Date(), isPrivate: false
        }
      ],
      messages: [
        { id: 'm1', senderId: 'stud2', senderName: 'Mary Poppins', text: 'Professor, I have uploaded the initial draft.', timestamp: new Date(Date.now() - 86400000) },
        { id: 'm2', senderId: 'coord1', senderName: 'Assoc. Prof. Andrew Miller', text: 'Great, I will review it shortly.', timestamp: new Date(Date.now() - 80000000) }
      ],
      tasks: [
        { id: 'tk1', text: 'Submit initial literature review', deadline: new Date(Date.now() + 86400000 * 5), status: 'TODO', assignedAt: new Date() },
        { id: 'tk2', text: 'Prepare presentation setup', status: 'DONE', assignedAt: new Date(Date.now() - 86400000) }
      ],
      timeline: [
        { stage: 'PROPOSAL', status: 'COMPLETED', date: new Date() },
        { stage: 'RESEARCH', status: 'IN_PROGRESS', date: new Date() },
        { stage: 'IMPLEMENTATION', status: 'PENDING' },
        { stage: 'REVIEW', status: 'PENDING' },
        { stage: 'DEFENSE', status: 'PENDING' }
      ]
    }
  ]);

  // Public Signals
  readonly theses = this._theses.asReadonly();

  // Computed views
  readonly myProposals = computed(() =>
    this._theses().filter(t => t.proposerId === this.currentUser().id)
  );

  readonly availableTheses = computed(() =>
    this._theses().filter(t => t.status === 'OPEN')
  );

  readonly myApplications = computed(() =>
    this._theses().filter(t => t.candidateId === this.currentUser().id)
  );

  getThesisById(id: string) {
    return computed(() => this._theses().find(t => t.id === id));
  }

  // Actions
  switchRole(role: UserRole) {
    if (role === 'COORDINATOR') {
      this.currentUser.set({ id: 'coord1', name: 'Assoc. Prof. Andrew Miller', role: 'COORDINATOR', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Andrew' });
    } else if (role === 'RESEARCHER') {
      this.currentUser.set({ id: 'res1', name: 'Dr. Helen Wright', role: 'RESEARCHER', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Helen' });
    } else {
      this.currentUser.set({ id: 'stud2', name: 'Mary Poppins', role: 'STUDENT', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mary' });
    }
  }

  addThesis(data: any) {
    const isStudent = this.currentUser().role === 'STUDENT';

    const newThesis: Thesis = {
      id: Math.random().toString(36).substr(2, 9),
      title: data.title,
      description: data.description,
      type: data.type,
      proposerId: this.currentUser().id,
      proposerName: this.currentUser().name,
      proposerRole: this.currentUser().role,
      status: isStudent ? 'PROPOSED' : 'OPEN',
      candidateId: isStudent ? this.currentUser().id : undefined,
      candidateName: isStudent ? this.currentUser().name : undefined,
      tags: data.tags,
      documents: [],
      messages: [],
      tasks: [],
      timeline: [
        { stage: 'PROPOSAL', status: 'COMPLETED', date: new Date() },
        { stage: 'RESEARCH', status: 'PENDING' },
        { stage: 'IMPLEMENTATION', status: 'PENDING' },
        { stage: 'REVIEW', status: 'PENDING' },
        { stage: 'DEFENSE', status: 'PENDING' }
      ]
    };
    this._theses.update(list => [newThesis, ...list]);
    this.notificationService.show(isStudent ? 'Topic proposed. Waiting for a supervisor.' : 'New topic created successfully!', 'success');
  }

  applyForThesis(thesisId: string, motivation: string) {
    const user = this.currentUser();
    this._theses.update(list => list.map(t => {
      if (t.id === thesisId) {
        return {
          ...t,
          status: 'PENDING',
          candidateId: user.id,
          candidateName: user.name,
          candidateMotivation: motivation
        };
      }
      return t;
    }));
    this.notificationService.show('Application sent to coordinator.', 'success');
  }

  acceptProposal(thesisId: string) {
    const user = this.currentUser();
    this._theses.update(list => list.map(t => {
      if (t.id === thesisId) {
        return {
          ...t,
          status: 'IN_PROGRESS',
          proposerId: user.id,
          proposerName: user.name,
          proposerRole: user.role,
          timeline: t.timeline.map(ev => ev.stage === 'RESEARCH' ? { ...ev, status: 'IN_PROGRESS', date: new Date() } : ev)
        };
      }
      return t;
    }));
    this.notificationService.show('Student proposal accepted. You are now the coordinator.', 'success');
  }

  acceptApplication(thesisId: string) {
    this._theses.update(list => list.map(t => {
      if (t.id === thesisId) {
        return {
          ...t,
          status: 'IN_PROGRESS',
          // Update timeline to start Research
          timeline: t.timeline.map(ev => ev.stage === 'RESEARCH' ? { ...ev, status: 'IN_PROGRESS', date: new Date() } : ev)
        };
      }
      return t;
    }));
    this.notificationService.show('Student application accepted.', 'success');
  }

  rejectApplication(thesisId: string) {
    this._theses.update(list => list.map(t => {
      if (t.id === thesisId) {
        return {
          ...t,
          status: 'OPEN',
          candidateId: undefined,
          candidateName: undefined,
          candidateMotivation: undefined
        };
      }
      return t;
    }));
    this.notificationService.show('Student application rejected.', 'info');
  }

  // --- Workspace Actions ---

  sendMessage(thesisId: string, text: string) {
    const user = this.currentUser();
    const msg: ChatMessage = {
      id: Math.random().toString(36).substr(2, 5),
      senderId: user.id,
      senderName: user.name,
      text,
      timestamp: new Date()
    };
    this._theses.update(list => list.map(t =>
      t.id === thesisId ? { ...t, messages: [...t.messages, msg] } : t
    ));
    this.notificationService.show('Message sent.', 'success');
  }

  addDocument(thesisId: string, file: File, type: ThesisDocument['type'], isPrivate: boolean) {
    const user = this.currentUser();
    // Create a blob URL for immediate download access
    const url = URL.createObjectURL(file);

    const doc: ThesisDocument = {
      id: Math.random().toString(36).substr(2, 5),
      name: file.name,
      type,
      url: url,
      uploadedBy: user.id,
      uploadedAt: new Date(),
      isPrivate
    };
    this._theses.update(list => list.map(t =>
      t.id === thesisId ? { ...t, documents: [...t.documents, doc] } : t
    ));
    this.notificationService.show(`Document "${file.name}" uploaded.`, 'success');
  }

  advanceTimeline(thesisId: string) {
    this._theses.update(list => list.map(t => {
      if (t.id !== thesisId) return t;

      const timeline = t.timeline.map(x => ({ ...x })); // Deep copy events
      const currentIdx = timeline.findIndex(ev => ev.status === 'IN_PROGRESS');

      if (currentIdx !== -1) {
        // Complete current
        timeline[currentIdx].status = 'COMPLETED';

        // Start next if available
        if (currentIdx + 1 < timeline.length) {
          timeline[currentIdx + 1].status = 'IN_PROGRESS';
          timeline[currentIdx + 1].date = new Date();
        }
      }
      return { ...t, timeline };
    }));
    this.notificationService.show('Project stage updated.', 'info');
  }

  // --- Task Management ---

  addTask(thesisId: string, text: string, deadline?: Date) {
    const newTask: ThesisTask = {
      id: Math.random().toString(36).substr(2, 6),
      text,
      deadline,
      status: 'TODO',
      assignedAt: new Date()
    };
    this._theses.update(list => list.map(t =>
      t.id === thesisId ? { ...t, tasks: [...t.tasks, newTask] } : t
    ));
    this.notificationService.show('Task assigned.', 'success');
  }

  updateTaskStatus(thesisId: string, taskId: string, status: ThesisTask['status']) {
    this._theses.update(list => list.map(t => {
      if (t.id !== thesisId) return t;
      const tasks = t.tasks.map(tk =>
        tk.id === taskId ? { ...tk, status } : tk
      );
      return { ...t, tasks };
    }));
  }

  deleteTask(thesisId: string, taskId: string) {
    this._theses.update(list => list.map(t =>
      t.id === thesisId ? { ...t, tasks: t.tasks.filter(tk => tk.id !== taskId) } : t
    ));
    this.notificationService.show('Task deleted.', 'info');
  }

  submitEvaluation(thesisId: string, evaluation: ThesisEvaluation) {
    this._theses.update(list => list.map(t =>
      t.id === thesisId ? { ...t, evaluation, status: 'FINISHED' } : t
    ));
    this.notificationService.show('Final evaluation submitted.', 'success');
  }
}