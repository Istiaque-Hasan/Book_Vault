/**
 * UI Class
 * Follows Single Responsibility Principle - handles all UI operations and DOM manipulations
 */
class UI {
    constructor() {
        this.bookCardTemplate = document.getElementById('book-card-template');
        this.booksGrid = document.getElementById('books-grid');
        this.wishlistGrid = document.getElementById('wishlist-grid');
        this.loadingElement = document.getElementById('loading');
        this.noResultsElement = document.getElementById('no-results');
        this.emptyWishlistElement = document.getElementById('empty-wishlist');
        this.bookDetailsElement = document.getElementById('book-details');
    }

    /**
     * Display books in the grid
     * @param {Array} books - Array of book objects
     */
    displayBooks(books) {
        this.hideLoading();
        this.hideNoResults();
        
        this.booksGrid.innerHTML = '';
        
        books.forEach(book => {
            const bookCard = this.createBookCard(book);
            this.booksGrid.appendChild(bookCard);
        });
        
        // Add animation delay for staggered effect
        const bookCards = this.booksGrid.querySelectorAll('.book-card');
        bookCards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
        });
    }

    /**
     * Display wishlist books
     * @param {Array} books - Array of wishlisted book objects
     */
    displayWishlistBooks(books) {
        this.hideEmptyWishlist();
        
        this.wishlistGrid.innerHTML = '';
        
        books.forEach(book => {
            const bookCard = this.createBookCard(book, true);
            this.wishlistGrid.appendChild(bookCard);
        });
        
        // Add animation delay for staggered effect
        const bookCards = this.wishlistGrid.querySelectorAll('.book-card');
        bookCards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
        });
    }

    /**
     * Create a book card element
     * @param {Object} book - Book object
     * @param {boolean} isWishlist - Whether this is for wishlist display
     * @returns {HTMLElement} Book card element
     */
    createBookCard(book, isWishlist = false) {
        const template = this.bookCardTemplate.content.cloneNode(true);
        const bookCard = template.querySelector('.book-card');
        
        // Set book ID
        bookCard.dataset.bookId = book.id;
        
        // Set cover image
        const bookImage = bookCard.querySelector('.book-image');
        bookImage.src = book.coverImage;
        bookImage.alt = `${book.title} cover`;
        
        // Set book title
        const bookTitle = bookCard.querySelector('.book-title');
        bookTitle.textContent = book.title;
        
        // Set author
        const bookAuthor = bookCard.querySelector('.book-author');
        bookAuthor.textContent = book.author;
        
        // Set genres
        const bookGenres = bookCard.querySelector('.book-genres');
        bookGenres.innerHTML = '';
        book.subjects.slice(0, 3).forEach(subject => {
            const genreTag = document.createElement('span');
            genreTag.className = 'genre-tag';
            genreTag.textContent = subject;
            bookGenres.appendChild(genreTag);
        });
        
        // Update wishlist button state
        const wishlistBtn = bookCard.querySelector('.wishlist-btn');
        const isInWishlist = this.isBookInWishlist(book.id);
        if (isInWishlist) {
            wishlistBtn.classList.add('active');
        }
        
        // If this is for wishlist display, remove the wishlist button
        if (isWishlist) {
            wishlistBtn.style.display = 'none';
        }
        
        return bookCard;
    }

    /**
     * Display book details
     * @param {Object} book - Book object
     */
    displayBookDetails(book) {
        this.bookDetailsElement.innerHTML = `
            <div class="book-details-header">
                <div class="book-details-cover">
                    <img src="${book.coverImage}" alt="${book.title} cover">
                </div>
                <div class="book-details-info">
                    <h1 class="book-details-title">${book.title}</h1>
                    <p class="book-details-author">by ${book.author}</p>
                    
                    <div class="book-details-genres">
                        ${book.subjects.map(subject => 
                            `<span class="genre-tag">${subject}</span>`
                        ).join('')}
                    </div>
                    
                    <p class="book-details-description">${book.description}</p>
                    
                    <div class="book-details-meta">
                        <p><strong>Languages:</strong> ${book.languages.join(', ') || 'English'}</p>
                        <p><strong>Downloads:</strong> ${book.downloadCount.toLocaleString()}</p>
                        <p><strong>Media Type:</strong> ${book.mediaType}</p>
                    </div>
                    
                    <div class="book-details-actions">
                        <button class="btn-primary" onclick="app.toggleWishlist(${book.id})">
                            <i class="fas fa-heart"></i>
                            ${this.isBookInWishlist(book.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                        </button>
                        ${this.getDownloadLinks(book)}
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Get download links for book formats
     * @param {Object} book - Book object
     * @returns {string} HTML for download links
     */
    getDownloadLinks(book) {
        const formats = book.formats;
        if (!formats) return '';
        
        const downloadLinks = [];
        
        // Add common formats
        const commonFormats = [
            { key: 'text/html', label: 'HTML', icon: 'fas fa-globe' },
            { key: 'application/epub+zip', label: 'EPUB', icon: 'fas fa-book' },
            { key: 'text/plain; charset=utf-8', label: 'Plain Text', icon: 'fas fa-file-alt' }
        ];
        
        commonFormats.forEach(format => {
            if (formats[format.key]) {
                downloadLinks.push(`
                    <a href="${formats[format.key]}" class="btn-primary" target="_blank">
                        <i class="${format.icon}"></i>
                        ${format.label}
                    </a>
                `);
            }
        });
        
        return downloadLinks.length > 0 ? downloadLinks.join('') : '';
    }

    /**
     * Update pagination controls
     * @param {number} currentPage - Current page number
     * @param {number} totalPages - Total number of pages
     */
    updatePagination(currentPage, totalPages) {
        const prevBtn = document.getElementById('prev-page');
        const nextBtn = document.getElementById('next-page');
        const pageNumbers = document.getElementById('page-numbers');
        
        // Update button states
        prevBtn.disabled = currentPage <= 1;
        nextBtn.disabled = currentPage >= totalPages;
        
        // Generate page numbers
        pageNumbers.innerHTML = '';
        
        if (totalPages <= 1) {
            return;
        }
        
        const maxVisiblePages = 5;
        let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
        
        if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }
        
        // Add first page if not visible
        if (startPage > 1) {
            this.addPageNumber(1, currentPage);
            if (startPage > 2) {
                this.addPageEllipsis();
            }
        }
        
        // Add visible page numbers
        for (let i = startPage; i <= endPage; i++) {
            this.addPageNumber(i, currentPage);
        }
        
        // Add last page if not visible
        if (endPage < totalPages) {
            if (endPage < totalPages - 1) {
                this.addPageEllipsis();
            }
            this.addPageNumber(totalPages, currentPage);
        }
    }

    /**
     * Add a page number button
     * @param {number} pageNum - Page number
     * @param {number} currentPage - Current page
     */
    addPageNumber(pageNum, currentPage) {
        const pageNumbers = document.getElementById('page-numbers');
        const pageBtn = document.createElement('button');
        pageBtn.className = `page-number ${pageNum === currentPage ? 'active' : ''}`;
        pageBtn.textContent = pageNum;
        pageBtn.addEventListener('click', () => {
            window.app.currentPageNumber = pageNum;
            window.app.displayBooks();
            window.app.saveUserPreferences();
        });
        pageNumbers.appendChild(pageBtn);
    }

    /**
     * Add page ellipsis
     */
    addPageEllipsis() {
        const pageNumbers = document.getElementById('page-numbers');
        const ellipsis = document.createElement('span');
        ellipsis.className = 'page-ellipsis';
        ellipsis.textContent = '...';
        pageNumbers.appendChild(ellipsis);
    }

    /**
     * Update wishlist buttons state
     */
    updateWishlistButtons() {
        const wishlistButtons = document.querySelectorAll('.wishlist-btn');
        wishlistButtons.forEach(btn => {
            const bookCard = btn.closest('.book-card');
            const bookId = parseInt(bookCard.dataset.bookId);
            
            if (this.isBookInWishlist(bookId)) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    /**
     * Check if book is in wishlist
     * @param {number} bookId - Book ID
     * @returns {boolean} Whether book is in wishlist
     */
    isBookInWishlist(bookId) {
        const wishlist = window.app.storage.getWishlist();
        return wishlist.some(book => book.id === bookId);
    }

    /**
     * Show loading state
     */
    showLoading() {
        this.loadingElement.classList.remove('hidden');
        this.hideNoResults();
    }

    /**
     * Hide loading state
     */
    hideLoading() {
        this.loadingElement.classList.add('hidden');
    }

    /**
     * Show no results message
     */
    showNoResults() {
        this.noResultsElement.classList.remove('hidden');
        this.hideLoading();
    }

    /**
     * Hide no results message
     */
    hideNoResults() {
        this.noResultsElement.classList.add('hidden');
    }

    /**
     * Show empty wishlist message
     */
    showEmptyWishlist() {
        this.emptyWishlistElement.classList.remove('hidden');
    }

    /**
     * Hide empty wishlist message
     */
    hideEmptyWishlist() {
        this.emptyWishlistElement.classList.add('hidden');
    }

    /**
     * Show error message
     * @param {string} message - Error message
     */
    showError(message) {
        // Create error notification
        const notification = document.createElement('div');
        notification.className = 'error-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-exclamation-triangle"></i>
                <span>${message}</span>
                <button class="notification-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #ff4757;
            color: white;
            padding: 1rem;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            this.removeNotification(notification);
        }, 5000);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            this.removeNotification(notification);
        });
    }

    /**
     * Remove notification
     * @param {HTMLElement} notification - Notification element
     */
    removeNotification(notification) {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }

    /**
     * Add smooth scroll to top
     */
    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    /**
     * Add fade in animation to element
     * @param {HTMLElement} element - Element to animate
     */
    fadeIn(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.5s ease-out';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 100);
    }

    /**
     * Add slide in animation to element
     * @param {HTMLElement} element - Element to animate
     */
    slideIn(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.3s ease-out';
            element.style.opacity = '1';
            element.style.transform = 'translateX(0)';
        }, 100);
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0.25rem;
        margin-left: auto;
    }
    
    .notification-close:hover {
        opacity: 0.8;
    }
    
    .page-ellipsis {
        padding: 0.5rem;
        color: #7f8c8d;
    }
`;
document.head.appendChild(style); 