import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard-filters-page',
  templateUrl: './dashboard-filters-page.component.html',
  styleUrls: ['./dashboard-filters-page.component.scss'],
})
export class DashboardFiltersPageComponent {
  onFiltersChange(values: any): void {
    console.log('Filter values changed:', values);
  }
}

