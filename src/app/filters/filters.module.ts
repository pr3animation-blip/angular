import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardFiltersComponent } from './dashboard-filters/dashboard-filters.component';
import { FilterDropdownComponent } from './filter-dropdown/filter-dropdown.component';

@NgModule({
  declarations: [DashboardFiltersComponent, FilterDropdownComponent],
  imports: [CommonModule],
  exports: [DashboardFiltersComponent],
})
export class FiltersModule {}

