import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DateFilterComponent } from './date-filter/date-filter.component';
import { FolderStructureComponent } from './folder-structure/folder-structure.component';
import { DashboardFiltersPageComponent } from './dashboard-filters-page/dashboard-filters-page.component';

const routes: Routes = [
  { path: '', redirectTo: '/date-filter', pathMatch: 'full' },
  { path: 'date-filter', component: DateFilterComponent },
  { path: 'folder-structure', component: FolderStructureComponent },
  { path: 'dashboard-filters', component: DashboardFiltersPageComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
