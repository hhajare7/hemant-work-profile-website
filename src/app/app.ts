import { Component, signal } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { MetricsComponent } from './components/metrics/metrics.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { ProjectModalComponent } from './components/project-modal/project-modal.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';
import { ToastComponent } from './components/toast/toast.component';
import { Project } from './data/portfolio-data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    AboutComponent,
    MetricsComponent,
    ProjectsComponent,
    ProjectModalComponent,
    SkillsComponent,
    ExperienceComponent,
    ContactComponent,
    FooterComponent,
    ToastComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  activeProject = signal<Project | null>(null);
  toastMessage = signal<string | null>(null);
  private toastTimeout: any;

  openProjectModal(project: Project): void {
    this.activeProject.set(project);
  }

  closeProjectModal(): void {
    this.activeProject.set(null);
  }

  handleCopy(event: { text: string; label: string }): void {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(event.text).then(() => {
        this.triggerToast(`${event.label} copied to clipboard!`);
      }).catch(() => {
        this.fallbackCopy(event.text, event.label);
      });
    } else {
      this.fallbackCopy(event.text, event.label);
    }
  }

  private fallbackCopy(text: string, label: string): void {
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    this.triggerToast(`${label} copied to clipboard!`);
  }

  private triggerToast(message: string): void {
    this.toastMessage.set(message);
    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = setTimeout(() => {
      this.toastMessage.set(null);
    }, 2800);
  }
}
