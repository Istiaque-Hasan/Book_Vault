/**
 * Book API Class
 * Follows Single Responsibility Principle - handles all API communication
 */
class BookAPI {
    constructor() {
        this.baseUrl = 'https://gutendex.com';
        this.cache = new Map();
        this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
    }

    /**
     * Get books from the Gutenberg API
     * @returns {Promise<Array>} Array of books
     */
    async getBooks() {
        try {
            const response = await this.makeRequest('/books');
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            return this.processBooks(data.results);
        } catch (error) {
            console.error('Error fetching books:', error);
            throw new Error('Failed to fetch books from the API');
        }
    }

    /**
     * Get a specific book by ID
     * @param {number} bookId - The book ID
     * @returns {Promise<Object>} Book object
     */
    async getBookById(bookId) {
        try {
            const response = await this.makeRequest(`/books/${bookId}`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            return this.processBook(data);
        } catch (error) {
            console.error('Error fetching book:', error);
            throw new Error('Failed to fetch book details');
        }
    }

    /**
     * Search books by title
     * @param {string} query - Search query
     * @returns {Promise<Array>} Array of matching books
     */
    async searchBooks(query) {
        try {
            const response = await this.makeRequest(`/books?search=${encodeURIComponent(query)}`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            return this.processBooks(data.results);
        } catch (error) {
            console.error('Error searching books:', error);
            throw new Error('Failed to search books');
        }
    }

    /**
     * Make HTTP request with caching
     * @param {string} endpoint - API endpoint
     * @returns {Promise<Response>} HTTP response
     */
    async makeRequest(endpoint) {
        const url = `${this.baseUrl}${endpoint}`;
        const cacheKey = url;
        
        // Check cache first
        const cached = this.cache.get(cacheKey);
        if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
            return cached.response.clone();
        }
        
        // Make actual request
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            }
        });
        
        // Cache the response
        this.cache.set(cacheKey, {
            response: response.clone(),
            timestamp: Date.now()
        });
        
        return response;
    }

    /**
     * Process and normalize book data from API
     * @param {Array} books - Raw books data from API
     * @returns {Array} Processed books array
     */
    processBooks(books) {
        return books.map(book => this.processBook(book));
    }

    /**
     * Process and normalize a single book
     * @param {Object} book - Raw book data from API
     * @returns {Object} Processed book object
     */
    processBook(book) {
        return {
            id: book.id,
            title: book.title,
            author: this.extractAuthor(book.authors),
            coverImage: this.getCoverImage(book.formats),
            subjects: this.extractSubjects(book.subjects),
            languages: book.languages || [],
            downloadCount: book.download_count || 0,
            bookshelves: book.bookshelves || [],
            mediaType: book.media_type || 'Text',
            formats: book.formats || {},
            description: this.extractDescription(book)
        };
    }

    /**
     * Extract author name from authors array
     * @param {Array} authors - Authors array from API
     * @returns {string} Author name
     */
    extractAuthor(authors) {
        if (!authors || authors.length === 0) {
            return 'Unknown Author';
        }
        
        const author = authors[0];
        if (author.name) {
            return author.name;
        }
        
        return 'Unknown Author';
    }

    /**
     * Get cover image URL from formats
     * @param {Object} formats - Book formats from API
     * @returns {string} Cover image URL
     */
    getCoverImage(formats) {
        if (!formats) {
            return this.getDefaultCoverImage();
        }
        
        // Try different image formats in order of preference
        const imageFormats = [
            'image/jpeg',
            'image/png',
            'image/webp'
        ];
        
        for (const format of imageFormats) {
            if (formats[format]) {
                return formats[format];
            }
        }
        
        // If no image found, return default
        return this.getDefaultCoverImage();
    }

    /**
     * Get default cover image
     * @returns {string} Default cover image URL
     */
    getDefaultCoverImage() {
        return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDIwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik01MCA3NUgxNTBWMjI1SDUwVjc1WiIgZmlsbD0iI0Q5RDlEOSIvPgo8cGF0aCBkPSJNNjAgODVIMTQwVjIxNUg2MFY4NVoiIGZpbGw9IndoaXRlIi8+CjxwYXRoIGQ9Ik03MCAxMDBIMTMwVjExMEg3MFYxMDBaIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik03MCAxMjBIMTMwVjEzMEg3MFYxMjBaIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik03MCAxNDBIMTMwVjE1MEg3MFYxNDBaIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik03MCAxNjBIMTMwVjE3MEg3MFYxNjBaIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik03MCAxODBIMTMwVjE5MEg3MFYxODBaIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik03MCAyMDBIMTMwVjIxMEg3MFYyMDBaIiBmaWxsPSIjRjVGNUY1Ii8+Cjwvc3ZnPgo=';
    }

    /**
     * Extract and clean subjects/genres
     * @param {Array} subjects - Subjects array from API
     * @returns {Array} Cleaned subjects array
     */
    extractSubjects(subjects) {
        if (!subjects || subjects.length === 0) {
            return ['General'];
        }
        
        return subjects.map(subject => {
            // Clean up subject names
            return subject
                .replace(/^Fiction\s*--\s*/i, '')
                .replace(/^Juvenile\s*Literature\s*--\s*/i, '')
                .replace(/^Children\'s\s*Literature\s*--\s*/i, '')
                .trim();
        }).filter(subject => subject.length > 0);
    }

    /**
     * Extract description from book data
     * @param {Object} book - Book data from API
     * @returns {string} Book description
     */
    extractDescription(book) {
        // Try to get description from various sources
        if (book.subjects && book.subjects.length > 0) {
            return `A ${book.subjects[0].toLowerCase()} book.`;
        }
        
        if (book.bookshelves && book.bookshelves.length > 0) {
            return `A book from the ${book.bookshelves[0]} collection.`;
        }
        
        return 'No description available.';
    }

    /**
     * Clear API cache
     */
    clearCache() {
        this.cache.clear();
    }

    /**
     * Get cache statistics
     * @returns {Object} Cache statistics
     */
    getCacheStats() {
        return {
            size: this.cache.size,
            entries: Array.from(this.cache.keys())
        };
    }
} 