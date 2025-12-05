import { Component } from '@angular/core';

interface NavItem {
  href: string;
  label: string;
}

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent {
  navItems: NavItem[] = [
    { href: '/date-filter', label: 'Date Filter' },
    { href: '/folder-structure', label: 'Folder Structure' },
    { href: '/dashboard-filters', label: 'Dashboard Filters' },
  ];
}
