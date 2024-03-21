/**
 * Main Application Class
 * Follows Single Responsibility Principle - manages application state and coordination
 */
class BookVaultApp {
    constructor() {
        this.currentPage = 'home';
        this.currentBookId = null;
        this.searchQuery = '';
        this.selectedGenre = '';
        this.currentPageNumber = 1;
        this.booksPerPage = 12;
        this.totalPages = 1;
        this.allBooks = [];
        this.filteredBooks = [];
        
        this.api = new BookAPI();
        this.ui = new UI();
        this.storage = new Storage();
        
        this.init();
    }

    /**
     * Initialize the application
     */
    init() {
        this.loadUserPreferences();
        this.setupEventListeners();
        this.loadBooks();
        this.updateWishlistCount();
    }

    /**
     * Load user preferences from localStorage
     */
    loadUserPreferences() {
        const preferences = this.storage.getUserPreferences();
        this.searchQuery = preferences.searchQuery || '';
        this.selectedGenre = preferences.selectedGenre || '';
        this.currentPageNumber = preferences.currentPage || 1;
        
        // Update UI with saved preferences
        if (this.searchQuery) {
            document.getElementById('search-input').value = this.searchQuery;
        }
    }

    /**
     * Save user preferences to localStorage
     */
    saveUserPreferences() {
        this.storage.saveUserPreferences({
            searchQuery: this.searchQuery,
            selectedGenre: this.selectedGenre,
            currentPage: this.currentPageNumber
        });
    }

    /**
     * Setup all event listeners
     */
    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.currentTarget.dataset.page;
                this.navigateToPage(page);
            });
        });

        // Mobile menu
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Search functionality
        const searchInput = document.getElementById('search-input');
        let searchTimeout;
        
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                this.searchQuery = e.target.value;
                this.currentPageNumber = 1;
                this.filterAndDisplayBooks();
                this.saveUserPreferences();
            }, 300);
        });

        // Genre filter
        const genreFilter = document.getElementById('genre-filter');
        genreFilter.addEventListener('change', (e) => {
            this.selectedGenre = e.target.value;
            this.currentPageNumber = 1;
            this.filterAndDisplayBooks();
            this.saveUserPreferences();
        });

        // Pagination
        document.getElementById('prev-page').addEventListener('click', () => {
            if (this.currentPageNumber > 1) {
                this.currentPageNumber--;
                this.displayBooks();
                this.saveUserPreferences();
            }
        });

        document.getElementById('next-page').addEventListener('click', () => {
            if (this.currentPageNumber < this.totalPages) {
                this.currentPageNumber++;
                this.displayBooks();
                this.saveUserPreferences();
            }
        });

        // Global event delegation for book cards
        document.addEventListener('click', (e) => {
            const target = e.target.closest('[data-action]');
            if (!target) return;

            const action = target.dataset.action;
            const bookCard = target.closest('.book-card');
            
            if (!bookCard) return;

            const bookId = parseInt(bookCard.dataset.bookId);

            switch (action) {
                case 'toggle-wishlist':
                    this.toggleWishlist(bookId);
                    break;
                case 'view-details':
                    this.viewBookDetails(bookId);
                    break;
            }
        });
    }

    /**
     * Load books from API
     */
    async loadBooks() {
        try {
            this.ui.showLoading();
            const books = await this.api.getBooks();
            this.allBooks = books;
            this.filterAndDisplayBooks();
            this.populateGenreFilter();
        } catch (error) {
            console.error('Error loading books:', error);
            this.ui.showError('Failed to load books. Please try again.');
        } finally {
            this.ui.hideLoading();
        }
    }

    /**
     * Filter books based on search query and genre
     */
    filterAndDisplayBooks() {
        this.filteredBooks = this.allBooks.filter(book => {
            const matchesSearch = !this.searchQuery || 
                book.title.toLowerCase().includes(this.searchQuery.toLowerCase());
            
            const matchesGenre = !this.selectedGenre || 
                book.subjects.some(subject => 
                    subject.toLowerCase().includes(this.selectedGenre.toLowerCase())
                );
            
            return matchesSearch && matchesGenre;
        });

        this.calculatePagination();
        this.displayBooks();
    }

    /**
     * Calculate pagination details
     */
    calculatePagination() {
        this.totalPages = Math.ceil(this.filteredBooks.length / this.booksPerPage);
        if (this.currentPageNumber > this.totalPages) {
            this.currentPageNumber = this.totalPages || 1;
        }
    }

    /**
     * Display books for current page
     */
    displayBooks() {
        const startIndex = (this.currentPageNumber - 1) * this.booksPerPage;
        const endIndex = startIndex + this.booksPerPage;
        const pageBooks = this.filteredBooks.slice(startIndex, endIndex);

        if (pageBooks.length === 0) {
            this.ui.showNoResults();
        } else {
            this.ui.displayBooks(pageBooks);
            this.ui.updatePagination(this.currentPageNumber, this.totalPages);
        }
    }

    /**
     * Populate genre filter dropdown
     */
    populateGenreFilter() {
        const genres = new Set();
        this.allBooks.forEach(book => {
            book.subjects.forEach(subject => {
                genres.add(subject);
            });
        });

        const genreFilter = document.getElementById('genre-filter');
        const currentValue = genreFilter.value;
        
        // Clear existing options except "All Genres"
        genreFilter.innerHTML = '<option value="">All Genres</option>';
        
        // Add genre options
        Array.from(genres).sort().forEach(genre => {
            const option = document.createElement('option');
            option.value = genre;
            option.textContent = genre;
            genreFilter.appendChild(option);
        });

        // Restore selected value
        if (currentValue) {
            genreFilter.value = currentValue;
        }
    }

    /**
     * Navigate to different pages
     */
    navigateToPage(page) {
        this.currentPage = page;
        
        // Update navigation active state
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[data-page="${page}"]`).classList.add('active');

        // Hide all pages
        document.querySelectorAll('.page').forEach(pageEl => {
            pageEl.classList.remove('active');
        });

        // Show target page
        document.getElementById(`${page}-page`).classList.add('active');

        // Load page-specific content
        switch (page) {
            case 'home':
                this.displayBooks();
                break;
            case 'wishlist':
                this.displayWishlist();
                break;
        }

        // Close mobile menu
        document.querySelector('.hamburger').classList.remove('active');
        document.querySelector('.nav-menu').classList.remove('active');
    }

    /**
     * Toggle book in wishlist
     */
    toggleWishlist(bookId) {
        const book = this.allBooks.find(b => b.id === bookId);
        if (!book) return;

        const wishlist = this.storage.getWishlist();
        const isInWishlist = wishlist.some(b => b.id === bookId);

        if (isInWishlist) {
            // Remove from wishlist
            const updatedWishlist = wishlist.filter(b => b.id !== bookId);
            this.storage.saveWishlist(updatedWishlist);
        } else {
            // Add to wishlist
            wishlist.push(book);
            this.storage.saveWishlist(wishlist);
        }

        this.updateWishlistCount();
        this.ui.updateWishlistButtons();
        
        // If on wishlist page, refresh display
        if (this.currentPage === 'wishlist') {
            this.displayWishlist();
        }
    }

    /**
     * Display wishlist books
     */
    displayWishlist() {
        const wishlist = this.storage.getWishlist();
        
        if (wishlist.length === 0) {
            this.ui.showEmptyWishlist();
        } else {
            this.ui.displayWishlistBooks(wishlist);
        }
    }

    /**
     * View book details
     */
    async viewBookDetails(bookId) {
        this.currentBookId = bookId;
        const book = this.allBooks.find(b => b.id === bookId);
        
        if (!book) {
            this.ui.showError('Book not found.');
            return;
        }

        this.navigateToPage('book-details');
        this.ui.displayBookDetails(book);
    }

    /**
     * Update wishlist count in navigation
     */
    updateWishlistCount() {
        const wishlist = this.storage.getWishlist();
        const countElement = document.querySelector('.wishlist-count');
        countElement.textContent = wishlist.length;
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new BookVaultApp();
}); 