# Book Vault - Discover Great Books

A modern, responsive web application that allows users to discover and explore books from Project Gutenberg's vast collection. Built with vanilla JavaScript following SOLID principles and object-oriented programming practices.

## 🌟 Features

### Core Functionality
- **Book Discovery**: Browse thousands of free books from Project Gutenberg
- **Real-time Search**: Search books by title with instant results
- **Genre Filtering**: Filter books by genre/topic using dropdown
- **Wishlist Management**: Save and manage your favorite books
- **Book Details**: View comprehensive information about each book
- **Pagination**: Navigate through books with intuitive pagination

### User Interface
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, intuitive interface with smooth animations
- **Navigation**: Easy navigation between Home, Wishlist, and Book Details pages
- **Loading States**: Visual feedback during data loading
- **Error Handling**: Graceful error handling with user-friendly messages

### Technical Features
- **Single Page Application**: No page refreshes, smooth navigation
- **Local Storage**: Persistent wishlist and user preferences
- **API Caching**: Efficient data caching for better performance
- **SOLID Principles**: Well-structured, maintainable code
- **Object-Oriented Design**: Modular, reusable components

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/book-vault.git
   cd book-vault
   ```

2. Open the project in your browser:
   - Double-click `index.html` to open directly
   - Or serve using a local server:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx serve .
     
     # Using PHP
     php -S localhost:8000
     ```

3. Navigate to `http://localhost:8000` in your browser

## 📁 Project Structure

```
book_vault/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── js/
│   ├── app.js          # Main application class
│   ├── api.js          # API communication layer
│   ├── ui.js           # User interface operations
│   └── storage.js      # Local storage management
└── README.md           # Project documentation
```

## 🏗️ Architecture

### SOLID Principles Implementation

1. **Single Responsibility Principle (SRP)**
   - `BookVaultApp`: Manages application state and coordination
   - `BookAPI`: Handles all API communication
   - `UI`: Manages all DOM operations and UI updates
   - `Storage`: Handles all localStorage operations

2. **Open/Closed Principle (OCP)**
   - Classes are open for extension but closed for modification
   - New features can be added without changing existing code

3. **Liskov Substitution Principle (LSP)**
   - All classes can be extended without breaking existing functionality

4. **Interface Segregation Principle (ISP)**
   - Each class has focused, specific responsibilities
   - No unnecessary dependencies between components

5. **Dependency Inversion Principle (DIP)**
   - High-level modules don't depend on low-level modules
   - Both depend on abstractions

### Object-Oriented Design

- **Encapsulation**: Data and methods are encapsulated within classes
- **Inheritance**: Classes can be extended for additional functionality
- **Polymorphism**: Different implementations can be used interchangeably
- **Abstraction**: Complex operations are abstracted into simple interfaces

## 🎨 Design Features

### Responsive Design
- **Mobile First**: Optimized for mobile devices
- **Flexible Grid**: Books grid adapts to screen size
- **Touch Friendly**: Large touch targets for mobile users
- **Readable Typography**: Optimized font sizes and spacing

### Animations
- **Smooth Transitions**: Page transitions and hover effects
- **Staggered Animations**: Book cards animate in sequence
- **Loading Animations**: Spinner and progress indicators
- **Micro-interactions**: Button hover states and feedback

### Accessibility
- **Semantic HTML**: Proper heading hierarchy and landmarks
- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Reader Support**: ARIA labels and descriptions
- **Focus Management**: Clear focus indicators

## 🔧 API Integration

### Gutenberg API
- **Endpoint**: `https://gutendex.com/books`
- **Documentation**: https://gutendex.com/
- **Features**:
  - Book metadata (title, author, subjects)
  - Cover images in multiple formats
  - Download links for various formats
  - Search functionality
  - Pagination support

### Data Processing
- **Normalization**: Consistent data structure across the app
- **Error Handling**: Graceful fallbacks for missing data
- **Caching**: Efficient API response caching
- **Image Fallbacks**: Default covers for missing images

## 💾 Local Storage

### Wishlist Management
- **Persistent Storage**: Wishlist survives browser restarts
- **Size Limits**: Prevents localStorage overflow
- **Data Validation**: Ensures data integrity
- **Export/Import**: Backup and restore functionality

### User Preferences
- **Search History**: Remembers last search query
- **Filter Settings**: Saves selected genre filter
- **Pagination State**: Remembers current page
- **UI Preferences**: User interface settings

## 🚀 Performance Optimizations

### Loading Performance
- **Lazy Loading**: Images load as needed
- **API Caching**: Reduces redundant API calls
- **Debounced Search**: Prevents excessive API requests
- **Efficient DOM Updates**: Minimal re-renders

### Memory Management
- **Event Delegation**: Reduces event listener count
- **Template Reuse**: Efficient DOM element creation
- **Garbage Collection**: Proper cleanup of unused objects
- **Storage Limits**: Prevents localStorage bloat

## 🧪 Testing

### Manual Testing Checklist
- [ ] Home page loads correctly
- [ ] Search functionality works
- [ ] Genre filter works
- [ ] Pagination works
- [ ] Wishlist add/remove works
- [ ] Book details page loads
- [ ] Responsive design on mobile
- [ ] Local storage persistence
- [ ] Error handling works
- [ ] Keyboard navigation works

## ✅ Assignment Requirements Checklist

### Core Requirements
- [x] Fetch data from Gutenberg API (`https://gutendex.com/books`)
- [x] Display books with title, author, cover image, genre, and ID
- [x] Real-time search by title with instant results
- [x] Genre dropdown filter for books
- [x] Wishlist with localStorage persistence
- [x] Love/liked icon for wishlist functionality
- [x] Pagination (next/previous + numbered pages)
- [x] Homepage, wishlist page, and book details page
- [x] Navigation bar
- [x] HTML/CSS layout with responsive design
- [x] Vanilla CSS (no Bootstrap/Tailwind)
- [x] Single page application (no page refresh)
- [x] SOLID principles implementation
- [x] Object-oriented approach
- [x] No templates used

### Bonus Features
- [x] Smooth animations for book cards
- [x] localStorage preferences persistence
- [x] Error handling with user notifications
- [x] Loading states and visual feedback
- [x] Accessibility features

**Happy Reading! 📚** 