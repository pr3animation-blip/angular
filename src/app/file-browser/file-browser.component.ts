import {
  Component,
  ElementRef,
  HostListener,
} from '@angular/core';

type SortOption = 'name' | 'date' | 'type';
type ViewMode = 'grid' | 'list';

interface FileItem {
  id: string;
  name: string;
  type: 'folder' | 'pdf' | 'image';
  dateModified: string;
  thumbnail?: string;
}

interface ChangeLogEntry {
  date: string;
  time: string;
  action: string;
  user?: string;
}

@Component({
  selector: 'app-file-browser',
  templateUrl: './file-browser.component.html',
  styleUrls: ['./file-browser.component.scss'],
})
export class FileBrowserComponent {
  // Sample data (same structure as React)
  private readonly sampleFiles: Record<string, FileItem[]> = {
    root: [
      { id: '1', name: 'All Projects', type: 'folder', dateModified: '12/04/2025, 10:30 AM' },
      { id: '2', name: 'Documents', type: 'folder', dateModified: '12/03/2025, 2:15 PM' },
      { id: '3', name: 'Archives', type: 'folder', dateModified: '12/01/2025, 9:00 AM' },
    ],
    'All Projects': [
      { id: '4', name: 'Fintory Projects', type: 'folder', dateModified: '12/04/2025, 10:44 AM' },
      { id: '5', name: 'Marketing', type: 'folder', dateModified: '12/02/2025, 3:30 PM' },
      { id: '6', name: 'Development', type: 'folder', dateModified: '11/28/2025, 11:00 AM' },
    ],
    'Fintory Projects': [
      { id: '7', name: 'customer #1', type: 'folder', dateModified: '09/28/2021, 10:44 AM' },
      { id: '8', name: 'customer #2', type: 'folder', dateModified: '09/28/2021, 10:44 AM' },
      { id: '9', name: 'customer #3', type: 'folder', dateModified: '09/28/2021, 10:44 AM' },
      { id: '10', name: 'customer #4', type: 'folder', dateModified: '09/28/2021, 10:44 AM' },
      { id: '11', name: 'customer #5', type: 'folder', dateModified: '09/28/2021, 10:44 AM' },
      { id: '12', name: 'customer #6', type: 'folder', dateModified: '09/28/2021, 10:44 AM' },
      { id: '13', name: 'customer #7', type: 'folder', dateModified: '09/28/2021, 10:44 AM' },
      { id: '14', name: 'customer #8', type: 'folder', dateModified: '09/28/2021, 10:44 AM' },
      {
        id: '15',
        name: 'screen_01',
        type: 'image',
        dateModified: '28.09.2021, 13:44',
        thumbnail: '/document-preview-screenshot.jpg',
      },
      { id: '16', name: 'design proposals', type: 'pdf', dateModified: '09/28/2021, 10:44 AM', thumbnail: 'https://placehold.co/300x400/e2e8f0/1e293b?text=Design+V1' },
      { id: '17', name: 'design proposals', type: 'pdf', dateModified: '09/28/2021, 10:44 AM', thumbnail: 'https://placehold.co/300x400/e2e8f0/1e293b?text=Design+V2' },
      { id: '18', name: 'design proposals', type: 'pdf', dateModified: '09/28/2021, 10:44 AM', thumbnail: 'https://placehold.co/300x400/e2e8f0/1e293b?text=Design+V3' },
      { id: '19', name: 'design proposals', type: 'pdf', dateModified: '09/28/2021, 10:44 AM', thumbnail: 'https://placehold.co/300x400/e2e8f0/1e293b?text=Design+V4' },
      { id: '20', name: 'design proposals', type: 'pdf', dateModified: '09/28/2021, 10:44 AM', thumbnail: 'https://placehold.co/300x400/e2e8f0/1e293b?text=Design+V5' },
      { id: '21', name: 'budget_2024', type: 'pdf', dateModified: '09/28/2021, 10:44 AM', thumbnail: 'https://placehold.co/300x400/fff1f2/be123c?text=Budget+2024' },
      { id: '22', name: 'contract_final', type: 'pdf', dateModified: '09/28/2021, 10:44 AM', thumbnail: 'https://placehold.co/300x400/f0f9ff/0369a1?text=Contract' },
    ],
  };

  currentPath: string[] = [];
  selectedId: string | null = null;
  sortBy: SortOption = 'type';
  viewMode: ViewMode = 'grid';
  isSortDropdownOpen = false;
  selectedFileForSheet: FileItem | null = null;
  isSheetOpen = false;

  constructor(private host: ElementRef<HTMLElement>) {}

  // ------- Helpers -------
  get canGoBack(): boolean {
    return this.currentPath.length > 0;
  }

  get currentFolderKey(): string {
    if (this.currentPath.length === 0) return 'root';
    return this.currentPath[this.currentPath.length - 1];
  }

  get files(): FileItem[] {
    return this.sampleFiles[this.currentFolderKey] || [];
  }

  get sortedFiles(): FileItem[] {
    const filesCopy = [...this.files];
    return filesCopy.sort((a, b) => {
      switch (this.sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'date':
          return new Date(b.dateModified).getTime() - new Date(a.dateModified).getTime();
        case 'type':
          if (a.type === b.type) return a.name.localeCompare(b.name);
          if (a.type === 'folder') return -1;
          if (b.type === 'folder') return 1;
          return a.type.localeCompare(b.type);
        default:
          return 0;
      }
    });
  }

  // ------- Navigation / breadcrumb -------
  navigateTo(index: number): void {
    if (index === -1) {
      // home/root
      this.currentPath = [];
    } else {
      this.currentPath = this.currentPath.slice(0, index + 1);
    }
    this.selectedId = null;
  }

  goBack(): void {
    if (!this.canGoBack) return;
    const targetIndex = this.currentPath.length - 2;
    this.navigateTo(targetIndex);
  }

  // ------- Folder handling -------
  onFileClick(file: FileItem): void {
    this.selectedId = file.id;
  }

  onFileDoubleClick(file: FileItem): void {
    if (file.type === 'folder') {
      this.currentPath = [...this.currentPath, file.name];
      this.selectedId = null;
    }
  }

  onMenuClick(event: MouseEvent, file: FileItem): void {
    event.stopPropagation(); // Prevent card click
    this.selectedFileForSheet = file;
    this.isSheetOpen = true;
  }

  closeSheet(): void {
    this.isSheetOpen = false;
    this.selectedFileForSheet = null;
  }

  getChangeLog(fileId: string): ChangeLogEntry[] {
    // Mock change log data
    const mockChangeLogs: Record<string, ChangeLogEntry[]> = {
      '1': [
        { date: '12/04/2025', time: '10:30 AM', action: 'Folder created', user: 'John Doe' },
        { date: '12/03/2025', time: '2:15 PM', action: 'Folder renamed', user: 'Jane Smith' },
      ],
      '2': [
        { date: '12/03/2025', time: '2:15 PM', action: 'Folder created', user: 'John Doe' },
      ],
      '15': [
        { date: '28.09.2021', time: '13:44', action: 'File uploaded', user: 'Admin' },
        { date: '27.09.2021', time: '10:20', action: 'File modified', user: 'Designer' },
        { date: '25.09.2021', time: '15:30', action: 'File created', user: 'Designer' },
      ],
      '16': [
        { date: '09/28/2021', time: '10:44 AM', action: 'File uploaded', user: 'Admin' },
        { date: '09/27/2021', time: '3:20 PM', action: 'File modified', user: 'Designer' },
      ],
    };

    return mockChangeLogs[fileId] || [
      { date: 'N/A', time: 'N/A', action: 'No change history available' },
    ];
  }

  // ------- Sort / View controls -------
  setSort(sort: SortOption): void {
    this.sortBy = sort;
    this.isSortDropdownOpen = false;
  }

  toggleSortDropdown(): void {
    this.isSortDropdownOpen = !this.isSortDropdownOpen;
  }

  setViewMode(mode: ViewMode): void {
    this.viewMode = mode;
  }

  // Close sort dropdown when clicking outside
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.isSortDropdownOpen = false;
    }
  }

  // Close sheet on ESC key
  @HostListener('document:keydown.escape', ['$event'])
  onEscapeKey(): void {
    if (this.isSheetOpen) {
      this.closeSheet();
    }
  }

  // ------- Utility -------
  isLastPathIndex(index: number): boolean {
    return index === this.currentPath.length - 1;
  }
}

