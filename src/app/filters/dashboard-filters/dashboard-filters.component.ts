import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { FilterOption } from '../filter-dropdown/filter-dropdown.component';

interface FilterValues {
  course: string;
  student: string;
  instructor: string;
  group: string;
}

@Component({
  selector: 'app-dashboard-filters',
  templateUrl: './dashboard-filters.component.html',
  styleUrls: ['./dashboard-filters.component.scss'],
})
export class DashboardFiltersComponent implements OnInit, OnChanges {
  @Input() values?: Partial<FilterValues>;
  @Output() valuesChange = new EventEmitter<FilterValues>();

  filterValues: FilterValues = {
    course: 'all',
    student: 'all',
    instructor: 'all',
    group: 'all',
  };

  courseOptions: FilterOption[] = [
    { label: 'All Courses', value: 'all' },
    { label: 'Private Pilot', value: 'private' },
    { label: 'Instrument Rating', value: 'instrument' },
    { label: 'Commercial Pilot', value: 'commercial' },
    { label: 'Multi-Engine', value: 'multi' },
  ];

  studentOptions: FilterOption[] = [
    { label: 'All Students', value: 'all' },
    { label: 'Active Students', value: 'active' },
    { label: 'Inactive Students', value: 'inactive' },
    { label: 'Graduated', value: 'graduated' },
  ];

  instructorOptions: FilterOption[] = [
    { label: 'All Instructors', value: 'all' },
    { label: 'John Smith', value: 'john' },
    { label: 'Sarah Johnson', value: 'sarah' },
    { label: 'Mike Williams', value: 'mike' },
  ];

  groupOptions: FilterOption[] = [
    { label: 'All Groups', value: 'all' },
    { label: 'Group A', value: 'a' },
    { label: 'Group B', value: 'b' },
    { label: 'Group C', value: 'c' },
  ];

  ngOnInit(): void {
    this.filterValues = {
      course: this.values?.course ?? 'all',
      student: this.values?.student ?? 'all',
      instructor: this.values?.instructor ?? 'all',
      group: this.values?.group ?? 'all',
    };
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.values && !changes.values.firstChange) {
      const v = changes.values.currentValue as Partial<FilterValues> | undefined;
      this.filterValues = {
        course: v?.course ?? 'all',
        student: v?.student ?? 'all',
        instructor: v?.instructor ?? 'all',
        group: v?.group ?? 'all',
      };
    }
  }

  handleChange(key: keyof FilterValues, value: string): void {
    const newValues: FilterValues = { ...this.filterValues, [key]: value };
    this.filterValues = newValues;
    this.valuesChange.emit(newValues);
  }
}

