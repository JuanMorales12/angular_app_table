import { Component, OnInit, AfterViewInit, ViewChild, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatSelectModule } from '@angular/material/select';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { User, UserFilter } from '../../models/user.model';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-table',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatSelectModule
  ],
  templateUrl: './user-table.html',
  styleUrl: './user-table.scss'
})
export class UserTableComponent implements OnInit, AfterViewInit {
  private readonly userService = inject(UserService);

  displayedColumns: string[] = ['id', 'name', 'email', 'company', 'city', 'phone', 'website'];
  dataSource = new MatTableDataSource<User>();

  searchControl = new FormControl('');
  filterControl = new FormControl<string>('all');

  loading = signal(false);
  totalRecords = signal(0);
  filteredRecords = signal(0);

  activeFilters = signal<UserFilter>({});

  cities: string[] = [];
  companies: string[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    // Custom sort accessor for nested properties - set this early
    this.dataSource.sortingDataAccessor = (item: User, property: string) => {
      switch (property) {
        case 'company':
          return item.company.name.toLowerCase();
        case 'city':
          return item.address.city.toLowerCase();
        case 'name':
          return item.name.toLowerCase();
        case 'email':
          return item.email.toLowerCase();
        default:
          return (item as any)[property];
      }
    };

    this.loadUsers();
    this.setupSearch();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  private loadUsers(): void {
    this.loading.set(true);
    this.userService.getUsers().subscribe({
      next: (users) => {
        this.dataSource.data = users;
        this.totalRecords.set(users.length);
        this.filteredRecords.set(users.length);
        this.loading.set(false);

        // Extract unique cities and companies for filters
        this.cities = [...new Set(users.map(u => u.address.city))].sort();
        this.companies = [...new Set(users.map(u => u.company.name))].sort();

        // Custom filter predicate for advanced filtering
        this.dataSource.filterPredicate = this.createFilterPredicate();
      },
      error: (error) => {
        console.error('Error loading users:', error);
        this.loading.set(false);
      }
    });
  }

  private setupSearch(): void {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe(searchTerm => {
        this.applyFilter(searchTerm || '');
      });
  }

  private applyFilter(filterValue: string): void {
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }

    this.updateFilteredRecords();
  }

  private updateFilteredRecords(): void {
    setTimeout(() => {
      this.filteredRecords.set(this.dataSource.filteredData?.length || 0);
    });
  }

  private createFilterPredicate() {
    return (data: User, filter: string): boolean => {
      const searchStr = filter.toLowerCase();

      return data.name.toLowerCase().includes(searchStr) ||
             data.email.toLowerCase().includes(searchStr) ||
             data.company.name.toLowerCase().includes(searchStr) ||
             data.address.city.toLowerCase().includes(searchStr) ||
             data.phone.toLowerCase().includes(searchStr) ||
             data.website.toLowerCase().includes(searchStr);
    };
  }

  filterByCity(city: string): void {
    if (city === 'all') {
      this.dataSource.filter = '';
      this.dataSource.filterPredicate = this.createFilterPredicate();
    } else {
      this.dataSource.filter = city.toLowerCase();
      this.dataSource.filterPredicate = (data: User) => {
        return data.address.city === city;
      };
    }

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }

    this.updateFilteredRecords();
  }

  filterByCompany(company: string): void {
    if (company === 'all') {
      this.dataSource.filter = '';
      this.dataSource.filterPredicate = this.createFilterPredicate();
    } else {
      this.dataSource.filter = company.toLowerCase();
      this.dataSource.filterPredicate = (data: User) => {
        return data.company.name === company;
      };
    }

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }

    this.updateFilteredRecords();
  }

  clearFilters(): void {
    this.searchControl.setValue('');
    this.filterControl.setValue('all');
    this.dataSource.filter = '';
    this.dataSource.filterPredicate = this.createFilterPredicate();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }

    this.updateFilteredRecords();
  }

  refreshData(): void {
    this.clearFilters();
    this.loadUsers();
  }

  exportData(): void {
    const dataToExport = this.dataSource.filteredData.map(user => ({
      ID: user.id,
      Name: user.name,
      Email: user.email,
      Company: user.company.name,
      City: user.address.city,
      Phone: user.phone,
      Website: user.website
    }));

    console.log('Exporting data:', dataToExport);
    // In a real app, you would implement CSV/Excel export here
  }
}
