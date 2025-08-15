// Menu data
const menuData = {
  "categories": [
    {"name": "Breakfast", "items": [{"dish": "Samosa", "price": 15},{"dish": "Bread Pakora", "price": 25},{"dish": "Maggi", "price": 50},{"dish": "Sandwich", "price": 50},{"dish": "Butter Toast (4 pcs)", "price": 50},{"dish": "Parantha with Pickle (Gobhi/Aloo/Onion)", "price": 60},{"dish": "Aloo Puri (4 pcs)", "price": 70},{"dish": "Chole Puri (4 pcs)", "price": 70},{"dish": "Parantha with Boondi Raita (Gobhi/Aloo/Onion)", "price": 70}]},
    {"name": "Starters", "items": [{"dish": "Spring Roll", "price": 100},{"dish": "Chilli Potato", "price": 120},{"dish": "Honey Chilli Potato", "price": 120},{"dish": "Crispy Veg", "price": 120},{"dish": "Manchurian Dry", "price": 150},{"dish": "Chilli Paneer Dry", "price": 150},{"dish": "Chilli Pepper Corn", "price": 150}]},
    {"name": "Tandoor Snacks", "items": [{"dish": "Mushroom Tikka", "price": 185},{"dish": "Paneer Tikka", "price": 200},{"dish": "Paneer Malai Tikka", "price": 220},{"dish": "Tandoori Chaap", "price": 180},{"dish": "Achari Chaap", "price": 180},{"dish": "Afghani Chaap", "price": 200},{"dish": "Malai Chaap", "price": 200}]},
    {"name": "Thali", "items": [{"dish": "Student Thali", "price": 95},{"dish": "Special Thali", "price": 140},{"dish": "Rajwadi Thali", "price": 250}]},
    {"name": "Vegetables", "items": [{"dish": "Jeera Aloo", "price": 140},{"dish": "Aloo Gobi", "price": 140},{"dish": "Dum Aloo", "price": 150},{"dish": "Aloo Matar", "price": 150},{"dish": "Mix Vegetable", "price": 150},{"dish": "Matar Mushroom", "price": 160}]},
    {"name": "Paneer", "items": [{"dish": "Shahi Paneer", "price": 200},{"dish": "Matar Paneer", "price": 200},{"dish": "Paneer Butter Masala", "price": 210},{"dish": "Paneer Lababdar", "price": 210},{"dish": "Kadai Paneer", "price": 210},{"dish": "Handi Paneer", "price": 210},{"dish": "Paneer Dhaniya Adraki", "price": 210},{"dish": "Kali Mirch Paneer", "price": 220},{"dish": "Paneer Bhurjee", "price": 220},{"dish": "Paneer Pasanda", "price": 220}]},
    {"name": "Dal", "items": [{"dish": "Rajma", "price": 150},{"dish": "Choley", "price": 160},{"dish": "Dal Tadka", "price": 160},{"dish": "Dal Makhani", "price": 180},{"dish": "Dal Bukhara", "price": 190}]},
    {"name": "Raita", "items": [{"dish": "Plain Curd", "price": 60},{"dish": "Boondi Raita", "price": 70},{"dish": "Mix Veg Raita", "price": 80}]},
    {"name": "Rice", "items": [{"dish": "Plain Rice", "price": 70},{"dish": "Jeera Rice", "price": 80},{"dish": "Veg Fried Rice", "price": 100},{"dish": "Szechuan Fried Rice", "price": 120},{"dish": "Paneer Fried Rice", "price": 150},{"dish": "Veg Pulao", "price": 150}]},
    {"name": "Chinese", "items": [{"dish": "Veg Chopsuey", "price": 150},{"dish": "Veg Manchurian Gravy", "price": 160},{"dish": "Singapore Paneer Gravy", "price": 210},{"dish": "Chilli Paneer Gravy", "price": 220},{"dish": "Chilli Mushroom Gravy", "price": 220}]},
    {"name": "Noodles", "items": [{"dish": "Veg Noodles", "price": 100},{"dish": "Veg Hakka Noodles", "price": 120},{"dish": "Singapuri Noodles", "price": 120},{"dish": "Szechuan Noodles", "price": 120},{"dish": "Paneer Noodles", "price": 150}]},
    {"name": "Pasta", "items": [{"dish": "White Sauce Pasta", "price": 170},{"dish": "Red Sauce Pasta", "price": 170}]},
    {"name": "Combos", "items": [{"dish": "Dal Chawal", "price": 90},{"dish": "Rajma Chawal", "price": 90},{"dish": "Choley Chawal", "price": 90},{"dish": "Dal Chawal (Large)", "price": 120},{"dish": "Rajma Chawal (Large)", "price": 120},{"dish": "Choley Chawal (Large)", "price": 120}]},
    {"name": "Breads", "items": [{"dish": "Tawa Roti", "price": 8},{"dish": "Tandoori Roti", "price": 12},{"dish": "Butter Roti", "price": 15},{"dish": "Plain Naan", "price": 35},{"dish": "Butter Naan", "price": 40},{"dish": "Laccha Parantha", "price": 35},{"dish": "Pudina Parantha", "price": 40},{"dish": "Misi Roti", "price": 40},{"dish": "Onion/Mix Kulcha", "price": 40}]},
    {"name": "South Indian", "items": [{"dish": "Idli Sambar", "price": 95},{"dish": "Vada Sambar", "price": 95},{"dish": "Mix (1 Idli, 1 Vada)", "price": 95},{"dish": "Plain Dosa", "price": 100},{"dish": "Masala Dosa", "price": 120},{"dish": "Butter Masala Dosa", "price": 130},{"dish": "Mysore Masala Dosa", "price": 130},{"dish": "Mix Veg Uttapam", "price": 140},{"dish": "Paneer Dosa", "price": 170}]},
    {"name": "Soups", "items": [{"dish": "Veg Soup", "price": 60},{"dish": "Veg Hot & Sour Soup", "price": 60},{"dish": "Veg Manchurian Soup", "price": 70},{"dish": "Cream of Tomato Soup", "price": 80},{"dish": "Sweet Corn Soup", "price": 80}]},
    {"name": "Beverages", "items": [{"dish": "Masala Tea", "price": 15},{"dish": "Hot Coffee", "price": 25},{"dish": "Lassi", "price": 45},{"dish": "Cold Coffee", "price": 90},{"dish": "Water Bottle", "price": 0},{"dish": "Cold Drink", "price": 0}]}
  ]
};

// Global state
let currentCategory = 'All';
let allItems = [];
let filteredItems = [];

// DOM elements
const categoryTabsContainer = document.getElementById('categoryTabs');
const menuItemsGrid = document.getElementById('menuItemsGrid');
const searchInput = document.getElementById('searchInput');
const noResults = document.getElementById('noResults');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Flatten all items for search functionality
    allItems = [];
    menuData.categories.forEach(category => {
        category.items.forEach(item => {
            allItems.push({
                ...item,
                category: category.name
            });
        });
    });
    
    filteredItems = [...allItems];
    
    // Create category tabs
    createCategoryTabs();
    
    // Display all items initially
    displayMenuItems(filteredItems);
    
    // Set up search functionality
    setupSearch();
    
    // Set up keyboard navigation
    setupKeyboardNavigation();
}

function createCategoryTabs() {
    // Add "All" category
    const allTab = createTab('All', true);
    categoryTabsContainer.appendChild(allTab);
    
    // Add category tabs
    menuData.categories.forEach(category => {
        const tab = createTab(category.name, false);
        categoryTabsContainer.appendChild(tab);
    });
}

function createTab(categoryName, isActive = false) {
    const tab = document.createElement('button');
    tab.className = `category-tab ${isActive ? 'active' : ''}`;
    tab.textContent = categoryName;
    tab.setAttribute('aria-label', `Filter by ${categoryName}`);
    tab.setAttribute('tabindex', isActive ? '0' : '-1');
    
    tab.addEventListener('click', () => {
        filterByCategory(categoryName);
        setActiveTab(tab);
    });
    
    return tab;
}

function setActiveTab(activeTab) {
    // Remove active class from all tabs
    const tabs = categoryTabsContainer.querySelectorAll('.category-tab');
    tabs.forEach(tab => {
        tab.classList.remove('active');
        tab.setAttribute('tabindex', '-1');
    });
    
    // Set active tab
    activeTab.classList.add('active');
    activeTab.setAttribute('tabindex', '0');
    
    // Scroll active tab into view
    activeTab.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center'
    });
}

function filterByCategory(categoryName) {
    currentCategory = categoryName;
    
    if (categoryName === 'All') {
        filteredItems = [...allItems];
    } else {
        filteredItems = allItems.filter(item => item.category === categoryName);
    }
    
    // Apply search filter if there's a search term
    const searchTerm = searchInput.value.trim();
    if (searchTerm) {
        applySearchFilter(searchTerm);
    } else {
        displayMenuItems(filteredItems);
    }
}

function setupSearch() {
    let searchTimeout;
    
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const searchTerm = e.target.value.trim();
            applySearchFilter(searchTerm);
        }, 300);
    });
    
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchInput.value = '';
            applySearchFilter('');
        }
    });
}

function applySearchFilter(searchTerm) {
    if (!searchTerm) {
        filterByCategory(currentCategory);
        return;
    }
    
    const searchResults = filteredItems.filter(item => 
        item.dish.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    displayMenuItems(searchResults);
}

function displayMenuItems(items) {
    // Clear existing items with fade out animation
    const existingItems = menuItemsGrid.querySelectorAll('.menu-item');
    existingItems.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('fade-out');
        }, index * 50);
    });
    
    // Wait for fade out animation to complete
    setTimeout(() => {
        menuItemsGrid.innerHTML = '';
        
        if (items.length === 0) {
            noResults.style.display = 'block';
            return;
        }
        
        noResults.style.display = 'none';
        
        // Create and display new items with fade in animation
        items.forEach((item, index) => {
            const menuItemElement = createMenuItem(item);
            menuItemElement.style.opacity = '0';
            menuItemsGrid.appendChild(menuItemElement);
            
            setTimeout(() => {
                menuItemElement.classList.add('fade-in');
                menuItemElement.style.opacity = '1';
            }, index * 100);
        });
    }, 300);
}

function createMenuItem(item) {
    const menuItem = document.createElement('div');
    menuItem.className = 'menu-item';
    menuItem.setAttribute('tabindex', '0');
    menuItem.setAttribute('aria-label', `${item.dish}, Price: ₹${item.price}`);
    
    const priceDisplay = item.price === 0 ? 'Available' : `₹${item.price}`;
    
    menuItem.innerHTML = `
        <div class="menu-item-header">
            <div class="menu-item-veg">
                <div class="menu-item-veg-dot"></div>
            </div>
            <div class="menu-item-name">${item.dish}</div>
        </div>
        <div class="menu-item-price">${priceDisplay}</div>
    `;
    
    // Add hover effect for keyboard navigation
    menuItem.addEventListener('focus', () => {
        menuItem.style.transform = 'translateY(-4px)';
        menuItem.style.boxShadow = '0 12px 24px rgba(255, 145, 77, 0.2)';
    });
    
    menuItem.addEventListener('blur', () => {
        menuItem.style.transform = '';
        menuItem.style.boxShadow = '';
    });
    
    return menuItem;
}

function setupKeyboardNavigation() {
    // Handle tab navigation
    categoryTabsContainer.addEventListener('keydown', (e) => {
        const tabs = categoryTabsContainer.querySelectorAll('.category-tab');
        const currentIndex = Array.from(tabs).findIndex(tab => tab === document.activeElement);
        
        let nextIndex;
        
        switch (e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                nextIndex = currentIndex > 0 ? currentIndex - 1 : tabs.length - 1;
                tabs[nextIndex].focus();
                break;
            case 'ArrowRight':
                e.preventDefault();
                nextIndex = currentIndex < tabs.length - 1 ? currentIndex + 1 : 0;
                tabs[nextIndex].focus();
                break;
            case 'Enter':
            case ' ':
                e.preventDefault();
                document.activeElement.click();
                break;
        }
    });
    
    // Handle menu item navigation
    menuItemsGrid.addEventListener('keydown', (e) => {
        const items = menuItemsGrid.querySelectorAll('.menu-item');
        const currentIndex = Array.from(items).findIndex(item => item === document.activeElement);
        
        if (currentIndex === -1) return;
        
        let nextIndex;
        const itemsPerRow = getItemsPerRow();
        
        switch (e.key) {
            case 'ArrowUp':
                e.preventDefault();
                nextIndex = currentIndex - itemsPerRow;
                if (nextIndex >= 0) {
                    items[nextIndex].focus();
                }
                break;
            case 'ArrowDown':
                e.preventDefault();
                nextIndex = currentIndex + itemsPerRow;
                if (nextIndex < items.length) {
                    items[nextIndex].focus();
                }
                break;
            case 'ArrowLeft':
                e.preventDefault();
                nextIndex = currentIndex > 0 ? currentIndex - 1 : items.length - 1;
                items[nextIndex].focus();
                break;
            case 'ArrowRight':
                e.preventDefault();
                nextIndex = currentIndex < items.length - 1 ? currentIndex + 1 : 0;
                items[nextIndex].focus();
                break;
        }
    });
}

function getItemsPerRow() {
    const gridStyles = window.getComputedStyle(menuItemsGrid);
    const gridTemplateColumns = gridStyles.gridTemplateColumns;
    return gridTemplateColumns.split(' ').length;
}

// Smooth scrolling for internal navigation
function smoothScrollTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Performance optimization: Debounce resize events
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Recalculate grid layout if needed
        const items = menuItemsGrid.querySelectorAll('.menu-item');
        if (items.length > 0) {
            // Trigger a reflow to ensure proper grid layout
            menuItemsGrid.style.display = 'none';
            menuItemsGrid.offsetHeight; // Force reflow
            menuItemsGrid.style.display = 'grid';
        }
    }, 250);
});

// Add loading state management
function showLoading() {
    menuItemsGrid.innerHTML = '<div class="loading">Loading menu...</div>';
}

function hideLoading() {
    const loading = menuItemsGrid.querySelector('.loading');
    if (loading) {
        loading.remove();
    }
}

// Export functions for potential external use
window.BansiwalaMenu = {
    filterByCategory,
    applySearchFilter,
    smoothScrollTo
};