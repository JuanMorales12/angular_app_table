# Angular User Management Table

A modern, feature-rich Angular application demonstrating a professional table component with API integration, search, filters, and pagination.

## Features

### Core Functionality
- **Real-time Search**: Debounced search across multiple fields (name, email, company, city, phone, website)
- **Advanced Filtering**: Filter by city and company with dropdown selects
- **Sorting**: Click column headers to sort data
- **Pagination**: Configurable page sizes (5, 10, 25, 50 items per page)
- **API Integration**: Fetches real data from JSONPlaceholder API
- **Loading States**: Shows spinner while fetching data
- **Responsive Design**: Works beautifully on mobile, tablet, and desktop

### Modern Angular Features
- **Standalone Components**: Uses Angular's modern standalone component architecture
- **Signals**: Leverages Angular signals for reactive state management
- **Modern Syntax**: Uses new control flow (@if, @for) instead of structural directives
- **TypeScript Strict Mode**: Full type safety with strict TypeScript configuration
- **Dependency Injection**: Modern inject() function instead of constructor injection
- **RxJS**: Proper reactive programming with observables, debouncing, and operators

### UI/UX Features
- **Material Design**: Built with Angular Material components
- **Beautiful Gradient Design**: Purple gradient theme with modern styling
- **Interactive Elements**: Hover effects, clickable rows, smooth transitions
- **Icons**: Rich icon set for better visual communication
- **Statistics Display**: Shows total records and filtered count
- **Action Buttons**: Clear filters, refresh data, and export functionality
- **Empty State**: Friendly message when no data matches filters

## Technology Stack

- **Angular 21.0.2**: Latest version with standalone components
- **Angular Material 21.0.2**: Material Design UI components
- **TypeScript 5.7.x**: Strict type checking
- **RxJS 7.8.x**: Reactive programming
- **SCSS**: Advanced styling with variables and nesting

## Project Structure

```
angular-table-app/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   └── user-table/
│   │   │       ├── user-table.ts          # Component logic
│   │   │       ├── user-table.html        # Template
│   │   │       └── user-table.scss        # Component styles
│   │   ├── models/
│   │   │   └── user.model.ts              # TypeScript interfaces
│   │   ├── services/
│   │   │   └── user.service.ts            # API service
│   │   ├── app.ts                          # Root component
│   │   ├── app.config.ts                   # App configuration
│   │   └── app.routes.ts                   # Routing config
│   ├── styles.scss                         # Global styles
│   └── index.html                          # HTML entry point
└── package.json                            # Dependencies
```

## Key Features Explained

### 1. Search Functionality
The search input uses RxJS operators for optimal performance:
- **debounceTime(300)**: Waits 300ms after user stops typing
- **distinctUntilChanged()**: Only triggers if value actually changed
- Searches across all text fields simultaneously

### 2. Custom Filter Predicate
The table uses a custom filter predicate function that:
- Searches across multiple fields
- Converts to lowercase for case-insensitive search
- Returns true if any field matches the search term

### 3. API Service
Clean service architecture with:
- Modern `inject()` function for dependencies
- Observable-based HTTP requests
- Simulated delay for better UX demonstration
- Type-safe interfaces for all data

### 4. Responsive Design
Media queries ensure the table works on all devices:
- Desktop: Full layout with all features
- Tablet: Reorganized toolbar
- Mobile: Stacked layout, smaller fonts, vertical action buttons

## Running the Application

### Development Server
```bash
cd angular-table-app
npm start
```
Navigate to [http://localhost:4200](http://localhost:4200)

### Build
```bash
npm run build
```
Build artifacts will be stored in `dist/` directory

### Watch Mode
```bash
npm run watch
```
Automatically rebuilds on file changes

## Component API

### UserTableComponent

**Properties:**
- `displayedColumns`: Array of column names to display
- `dataSource`: MatTableDataSource with user data
- `searchControl`: FormControl for search input
- `filterControl`: FormControl for filter dropdowns
- `loading`: Signal for loading state
- `totalRecords`: Signal for total record count

**Methods:**
- `loadUsers()`: Fetches users from API
- `setupSearch()`: Initializes search with debouncing
- `applyFilter(filterValue)`: Applies search filter to table
- `filterByCity(city)`: Filters data by selected city
- `filterByCompany(company)`: Filters data by selected company
- `clearFilters()`: Resets all filters
- `refreshData()`: Reloads data from API
- `exportData()`: Exports filtered data (console log for demo)

## Future Enhancements

Possible improvements for a production application:
1. **Real Export**: Implement CSV/Excel export functionality
2. **User Details**: Add modal or detail view for individual users
3. **CRUD Operations**: Add create, update, delete functionality
4. **Advanced Filters**: Multi-select filters, date ranges, etc.
5. **Column Management**: Allow users to show/hide columns
6. **Saved Filters**: Save user's filter preferences
7. **Backend Pagination**: Implement server-side pagination for large datasets
8. **Testing**: Add unit and E2E tests
9. **Accessibility**: Enhanced ARIA labels and keyboard navigation
10. **Dark Mode**: Toggle between light and dark themes

## Development Highlights

This project demonstrates:
- Modern Angular development practices (2024-2025)
- Clean, maintainable code architecture
- TypeScript best practices with strict typing
- Reactive programming with RxJS
- Material Design implementation
- Professional UI/UX design
- Responsive web design
- API integration patterns
- State management with signals

## Performance Considerations

- Debounced search to reduce unnecessary filtering
- OnPush change detection compatible (using signals)
- Lazy loading potential for routing
- Optimized bundle size with tree-shaking
- Virtual scrolling ready (can add with CDK)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

Built with Angular and Material Design
