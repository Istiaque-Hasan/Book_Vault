/**
 * Storage Class
 * Follows Single Responsibility Principle - handles all localStorage operations
 */
class Storage {
    constructor() {
        this.wishlistKey = 'book_vault_wishlist';
        this.preferencesKey = 'book_vault_preferences';
        this.maxWishlistSize = 100; // Prevent localStorage from getting too large
    }

    /**
     * Save wishlist to localStorage
     * @param {Array} wishlist - Array of book objects
     */
    saveWishlist(wishlist) {
        try {
            // Limit wishlist size to prevent localStorage overflow
            const limitedWishlist = wishlist.slice(-this.maxWishlistSize);
            localStorage.setItem(this.wishlistKey, JSON.stringify(limitedWishlist));
        } catch (error) {
            console.error('Error saving wishlist to localStorage:', error);
            // If localStorage is full, try to clear some old data
            this.clearOldData();
            try {
                localStorage.setItem(this.wishlistKey, JSON.stringify(wishlist));
            } catch (secondError) {
                console.error('Failed to save wishlist even after clearing old data:', secondError);
            }
        }
    }

    /**
     * Get wishlist from localStorage
     * @returns {Array} Array of book objects
     */
    getWishlist() {
        try {
            const wishlistData = localStorage.getItem(this.wishlistKey);
            if (!wishlistData) {
                return [];
            }
            
            const wishlist = JSON.parse(wishlistData);
            
            // Validate wishlist data structure
            if (!Array.isArray(wishlist)) {
                console.warn('Invalid wishlist data found, resetting to empty array');
                this.saveWishlist([]);
                return [];
            }
            
            return wishlist;
        } catch (error) {
            console.error('Error reading wishlist from localStorage:', error);
            // Clear corrupted data
            this.saveWishlist([]);
            return [];
        }
    }

    /**
     * Add book to wishlist
     * @param {Object} book - Book object to add
     * @returns {boolean} Whether book was successfully added
     */
    addToWishlist(book) {
        try {
            const wishlist = this.getWishlist();
            
            // Check if book is already in wishlist
            const existingIndex = wishlist.findIndex(item => item.id === book.id);
            if (existingIndex !== -1) {
                return false; // Book already exists
            }
            
            // Add book to wishlist
            wishlist.push(book);
            this.saveWishlist(wishlist);
            return true;
        } catch (error) {
            console.error('Error adding book to wishlist:', error);
            return false;
        }
    }

    /**
     * Remove book from wishlist
     * @param {number} bookId - ID of book to remove
     * @returns {boolean} Whether book was successfully removed
     */
    removeFromWishlist(bookId) {
        try {
            const wishlist = this.getWishlist();
            const filteredWishlist = wishlist.filter(book => book.id !== bookId);
            
            if (filteredWishlist.length === wishlist.length) {
                return false; // Book wasn't in wishlist
            }
            
            this.saveWishlist(filteredWishlist);
            return true;
        } catch (error) {
            console.error('Error removing book from wishlist:', error);
            return false;
        }
    }

    /**
     * Check if book is in wishlist
     * @param {number} bookId - ID of book to check
     * @returns {boolean} Whether book is in wishlist
     */
    isInWishlist(bookId) {
        try {
            const wishlist = this.getWishlist();
            return wishlist.some(book => book.id === bookId);
        } catch (error) {
            console.error('Error checking wishlist status:', error);
            return false;
        }
    }

    /**
     * Get wishlist count
     * @returns {number} Number of books in wishlist
     */
    getWishlistCount() {
        try {
            const wishlist = this.getWishlist();
            return wishlist.length;
        } catch (error) {
            console.error('Error getting wishlist count:', error);
            return 0;
        }
    }

    /**
     * Clear wishlist
     */
    clearWishlist() {
        try {
            localStorage.removeItem(this.wishlistKey);
        } catch (error) {
            console.error('Error clearing wishlist:', error);
        }
    }

    /**
     * Save user preferences
     * @param {Object} preferences - User preferences object
     */
    saveUserPreferences(preferences) {
        try {
            const existingPreferences = this.getUserPreferences();
            const updatedPreferences = { ...existingPreferences, ...preferences };
            localStorage.setItem(this.preferencesKey, JSON.stringify(updatedPreferences));
        } catch (error) {
            console.error('Error saving user preferences:', error);
        }
    }

    /**
     * Get user preferences
     * @returns {Object} User preferences object
     */
    getUserPreferences() {
        try {
            const preferencesData = localStorage.getItem(this.preferencesKey);
            if (!preferencesData) {
                return {};
            }
            
            const preferences = JSON.parse(preferencesData);
            
            // Validate preferences data structure
            if (typeof preferences !== 'object' || preferences === null) {
                console.warn('Invalid preferences data found, resetting to empty object');
                this.saveUserPreferences({});
                return {};
            }
            
            return preferences;
        } catch (error) {
            console.error('Error reading user preferences from localStorage:', error);
            // Clear corrupted data
            this.saveUserPreferences({});
            return {};
        }
    }

    /**
     * Get specific user preference
     * @param {string} key - Preference key
     * @param {*} defaultValue - Default value if preference doesn't exist
     * @returns {*} Preference value
     */
    getUserPreference(key, defaultValue = null) {
        try {
            const preferences = this.getUserPreferences();
            return preferences[key] !== undefined ? preferences[key] : defaultValue;
        } catch (error) {
            console.error('Error getting user preference:', error);
            return defaultValue;
        }
    }

    /**
     * Set specific user preference
     * @param {string} key - Preference key
     * @param {*} value - Preference value
     */
    setUserPreference(key, value) {
        try {
            const preferences = this.getUserPreferences();
            preferences[key] = value;
            this.saveUserPreferences(preferences);
        } catch (error) {
            console.error('Error setting user preference:', error);
        }
    }

    /**
     * Clear user preferences
     */
    clearUserPreferences() {
        try {
            localStorage.removeItem(this.preferencesKey);
        } catch (error) {
            console.error('Error clearing user preferences:', error);
        }
    }

    /**
     * Clear old data to free up localStorage space
     */
    clearOldData() {
        try {
            // Get all localStorage keys
            const keys = Object.keys(localStorage);
            
            // Find keys that might be old data
            const oldKeys = keys.filter(key => 
                key.startsWith('book_vault_') && 
                key !== this.wishlistKey && 
                key !== this.preferencesKey
            );
            
            // Remove old keys
            oldKeys.forEach(key => {
                localStorage.removeItem(key);
            });
            
            console.log(`Cleared ${oldKeys.length} old data entries`);
        } catch (error) {
            console.error('Error clearing old data:', error);
        }
    }

    /**
     * Get localStorage usage statistics
     * @returns {Object} Usage statistics
     */
    getStorageStats() {
        try {
            const wishlist = this.getWishlist();
            const preferences = this.getUserPreferences();
            
            return {
                wishlistSize: wishlist.length,
                preferencesKeys: Object.keys(preferences).length,
                totalLocalStorageSize: this.getLocalStorageSize(),
                maxWishlistSize: this.maxWishlistSize
            };
        } catch (error) {
            console.error('Error getting storage stats:', error);
            return {
                wishlistSize: 0,
                preferencesKeys: 0,
                totalLocalStorageSize: 0,
                maxWishlistSize: this.maxWishlistSize
            };
        }
    }

    /**
     * Get total localStorage size in bytes
     * @returns {number} Size in bytes
     */
    getLocalStorageSize() {
        try {
            let totalSize = 0;
            for (let key in localStorage) {
                if (localStorage.hasOwnProperty(key)) {
                    totalSize += localStorage[key].length + key.length;
                }
            }
            return totalSize;
        } catch (error) {
            console.error('Error calculating localStorage size:', error);
            return 0;
        }
    }

    /**
     * Export wishlist data
     * @returns {string} JSON string of wishlist data
     */
    exportWishlist() {
        try {
            const wishlist = this.getWishlist();
            return JSON.stringify(wishlist, null, 2);
        } catch (error) {
            console.error('Error exporting wishlist:', error);
            return '[]';
        }
    }

    /**
     * Import wishlist data
     * @param {string} wishlistData - JSON string of wishlist data
     * @returns {boolean} Whether import was successful
     */
    importWishlist(wishlistData) {
        try {
            const wishlist = JSON.parse(wishlistData);
            
            // Validate imported data
            if (!Array.isArray(wishlist)) {
                throw new Error('Invalid wishlist data format');
            }
            
            // Validate each book object
            const validBooks = wishlist.filter(book => 
                book && 
                typeof book === 'object' && 
                typeof book.id === 'number' && 
                typeof book.title === 'string'
            );
            
            this.saveWishlist(validBooks);
            return true;
        } catch (error) {
            console.error('Error importing wishlist:', error);
            return false;
        }
    }

    /**
     * Backup all data
     * @returns {Object} Backup data object
     */
    backupData() {
        try {
            return {
                wishlist: this.getWishlist(),
                preferences: this.getUserPreferences(),
                timestamp: new Date().toISOString(),
                version: '1.0'
            };
        } catch (error) {
            console.error('Error creating backup:', error);
            return null;
        }
    }

    /**
     * Restore data from backup
     * @param {Object} backupData - Backup data object
     * @returns {boolean} Whether restore was successful
     */
    restoreData(backupData) {
        try {
            if (!backupData || typeof backupData !== 'object') {
                throw new Error('Invalid backup data');
            }
            
            if (backupData.wishlist) {
                this.saveWishlist(backupData.wishlist);
            }
            
            if (backupData.preferences) {
                this.saveUserPreferences(backupData.preferences);
            }
            
            return true;
        } catch (error) {
            console.error('Error restoring backup:', error);
            return false;
        }
    }
} 