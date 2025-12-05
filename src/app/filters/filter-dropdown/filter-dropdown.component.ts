import {
  Component,
  Input,
  Output,
  EventEmitter,
  ElementRef,
  HostListener,
  OnChanges,
  SimpleChanges,
} from '@angular/core';

export interface FilterOption {
  label: string;
  value: string;
}

@Component({
  selector: 'app-filter-dropdown',
  templateUrl: './filter-dropdown.component.html',
  styleUrls: ['./filter-dropdown.component.scss'],
})
export class FilterDropdownComponent implements OnChanges {
  @Input() label!: string;
  @Input() options: FilterOption[] = [];
  @Input() value?: string;
  @Input() placeholder: string = 'Select...';
  @Input() extraClass: string = '';

  @Output() valueChange = new EventEmitter<string>();

  isOpen = false;
  selectedValue?: string;

  constructor(private host: ElementRef<HTMLElement>) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.value && !changes.value.firstChange) {
      this.selectedValue = this.value ?? this.options[0]?.value;
    } else if (!this.selectedValue) {
      this.selectedValue = this.value ?? this.options[0]?.value;
    }
  }

  get selectedOption(): FilterOption | undefined {
    return this.options.find((o) => o.value === this.selectedValue);
  }

  toggleOpen(): void {
    this.isOpen = !this.isOpen;
  }

  select(option: FilterOption): void {
    this.selectedValue = option.value;
    this.valueChange.emit(option.value);
    this.isOpen = false;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.isOpen = false;
    }
  }
}

