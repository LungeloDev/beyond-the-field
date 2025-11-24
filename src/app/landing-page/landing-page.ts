import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './landing-page.html',
  styleUrls: ['./landing-page.css'],
})
export class LandingPage {
  showScrollTop = false;
  mobileMenuOpen = false;
  currentYear = new Date().getFullYear();

  @HostListener('window:scroll')
  onScroll() {
    const offset = window.scrollY || document.documentElement.scrollTop || 0;
    this.showScrollTop = offset > 300;
  }


  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  mobileNav(section: string) {
    this.mobileMenuOpen = false;
    this.scrollToSection(section);
  }


  scrollToSection(id: string): void {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  openEmail(): void {
    window.location.href = 'mailto:letsdothis@bdf.co.za';
  }

  openWhatsApp(): void {
    // Direct WhatsApp link using the provided number
    const phone = '27692576170';
    const text = encodeURIComponent('Hi Beyond Da Field team, I would love to collaborate or learn more about your programmes.');
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  }
}
