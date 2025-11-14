"use client";

import React, { useState } from 'react';

export default function MarketplacePage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState('all');
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedRatings, setSelectedRatings] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedAvailability, setSelectedAvailability] = useState<string[]>([]);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [showAllLocations, setShowAllLocations] = useState(false);
  const [showAllTags, setShowAllTags] = useState(false);
  const [showAllBrands, setShowAllBrands] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Helper functions for checkbox handling
  const handleCheckboxChange = (item: string, selectedItems: string[], setSelectedItems: (items: string[]) => void) => {
    if (selectedItems.includes(item)) {
      setSelectedItems(selectedItems.filter(i => i !== item));
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const handleTagCheckboxChange = (tagId: string) => {
    handleCheckboxChange(tagId, selectedTags, setSelectedTags);
  };

  const handleCategoryCheckboxChange = (categoryId: string) => {
    handleCheckboxChange(categoryId, selectedCategories, setSelectedCategories);
  };

  const handleLocationCheckboxChange = (locationId: string) => {
    handleCheckboxChange(locationId, selectedLocations, setSelectedLocations);
  };

  const handleRatingCheckboxChange = (ratingId: string) => {
    handleCheckboxChange(ratingId, selectedRatings, setSelectedRatings);
  };

  const handleBrandCheckboxChange = (brandId: string) => {
    handleCheckboxChange(brandId, selectedBrands, setSelectedBrands);
  };

  const handleAvailabilityCheckboxChange = (availabilityId: string) => {
    handleCheckboxChange(availabilityId, selectedAvailability, setSelectedAvailability);
  };

  const categories = [
    { id: 'all-products', name: 'All Products' },
    { id: 'fruits', name: 'Fruits' },
    { id: 'vegetables', name: 'Vegetables' },
    { id: 'grains', name: 'Grains' },
    { id: 'dairy', name: 'Dairy' },
    { id: 'poultry', name: 'Poultry' },
    { id: 'meat', name: 'Meat' },
    { id: 'fish', name: 'Fish' },
    { id: 'spices', name: 'Spices' },
    { id: 'herbs', name: 'Herbs' },
    { id: 'flowers', name: 'Flowers' },
    { id: 'seeds', name: 'Seeds' },
    { id: 'fertilizers', name: 'Fertilizers' },
    { id: 'pesticides', name: 'Pesticides' },
    { id: 'tools', name: 'Tools' }
  ];

  const priceRanges = [
    { id: 'all', name: 'All Prices' },
    { id: '0-50', name: 'Under ₹50' },
    { id: '50-100', name: '₹50 - ₹100' },
    { id: '100-200', name: '₹100 - ₹200' },
    { id: '200+', name: 'Over ₹200' }
  ];

  const locations = [
    { id: 'all', name: 'All Locations' },
    { id: 'punjab', name: 'Punjab' },
    { id: 'haryana', name: 'Haryana' },
    { id: 'maharashtra', name: 'Maharashtra' },
    { id: 'karnataka', name: 'Karnataka' },
    { id: 'tamil-nadu', name: 'Tamil Nadu' },
    { id: 'gujarat', name: 'Gujarat' },
    { id: 'kerala', name: 'Kerala' }
  ];

  const tags = [
    { id: 'all', name: 'All Tags' },
    { id: 'organic', name: 'Organic' },
    { id: 'fresh', name: 'Fresh' },
    { id: 'premium', name: 'Premium' },
    { id: 'seasonal', name: 'Seasonal' },
    { id: 'bulk', name: 'Bulk Available' },
    { id: 'gluten-free', name: 'Gluten Free' },
    { id: 'non-gmo', name: 'Non-GMO' },
    { id: 'pesticide-free', name: 'Pesticide Free' },
    { id: 'locally-grown', name: 'Locally Grown' },
    { id: 'export-quality', name: 'Export Quality' },
    { id: 'hybrid', name: 'Hybrid' }
  ];

  const ratings = [
    { id: '5', name: '5 Stars', stars: 5 },
    { id: '4', name: '4 Stars & Up', stars: 4 },
    { id: '3', name: '3 Stars & Up', stars: 3 },
    { id: '2', name: '2 Stars & Up', stars: 2 },
    { id: '1', name: '1 Star & Up', stars: 1 }
  ];

  const brands = [
    { id: 'brand1', name: 'Green Valley Farms' },
    { id: 'brand2', name: 'Organic Harvest' },
    { id: 'brand3', name: 'Fresh Fields' },
    { id: 'brand4', name: 'Nature Best' },
    { id: 'brand5', name: 'Farm Fresh Co.' },
    { id: 'brand6', name: 'Eco Produce' }
  ];

  const availability = [
    { id: 'in-stock', name: 'In Stock' },
    { id: 'out-of-stock', name: 'Out of Stock' },
    { id: 'pre-order', name: 'Pre-order' },
    { id: 'limited', name: 'Limited Stock' }
  ];

  return (
    <div className="min-h-screen bg-gray-50" suppressHydrationWarning>
      <div className="container mx-auto px-4 py-8" suppressHydrationWarning>
        <div className="text-center mb-8" suppressHydrationWarning>
          <h1 className="text-4xl font-bold text-green-800 mb-4">Marketplace</h1>
          <p className="text-lg text-gray-600">Buy and sell agricultural products</p>
        </div>

        {/* Mobile Filter Button */}
        <div className="lg:hidden mb-4" suppressHydrationWarning>
          <button
            onClick={() => setShowMobileFilters(true)}
            className="w-full bg-green-600 text-white px-4 py-3 rounded-lg font-medium flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filters
          </button>
        </div>

        <div className="flex gap-6" suppressHydrationWarning>
          {/* Sidebar Filters - Desktop */}
          <div className="hidden lg:block w-64 bg-white rounded-lg shadow-sm border border-gray-200 p-6" suppressHydrationWarning>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-800">Filters</h3>
              <button 
                onClick={() => {
                  setSelectedCategories([]);
                  setPriceRange('all');
                  setSelectedLocations([]);
                  setSelectedTags([]);
                  setSelectedRatings([]);
                  setSelectedBrands([]);
                  setSelectedAvailability([]);
                }}
                className="text-sm text-green-600 hover:text-green-700"
              >
                Clear All
              </button>
            </div>

            {/* Tag Filter */}
            <div className="mb-6" suppressHydrationWarning>
              <h4 className="font-medium text-gray-700 mb-3">Tags</h4>
              <div className="flex flex-wrap gap-2" suppressHydrationWarning>
                {(showAllTags ? tags : tags.slice(0, 8)).map((tag) => (
                  <label
                    key={tag.id}
                    className={`inline-flex items-center px-3 py-1 rounded-full text-sm cursor-pointer transition-colors ${
                      selectedTags.includes(tag.id)
                        ? 'bg-green-100 text-green-800 border border-green-300'
                        : 'bg-gray-100 text-gray-700 border border-gray-300 hover:bg-gray-200'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedTags.includes(tag.id)}
                      onChange={() => handleTagCheckboxChange(tag.id)}
                      className="sr-only"
                    />
                    <span>{tag.name}</span>
                  </label>
                ))}
              </div>
              {tags.length > 8 && (
                <button
                  onClick={() => setShowAllTags(!showAllTags)}
                  className="text-sm text-green-600 hover:text-green-700 mt-2"
                >
                  {showAllTags ? 'Show Less' : 'Show All'}
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div className="mb-6" suppressHydrationWarning>
              <h4 className="text-sm font-medium text-gray-900 mb-3">Category</h4>
              <div className="space-y-2 max-h-40 overflow-y-auto" suppressHydrationWarning>
                {(showAllCategories ? categories : categories.slice(0, 5)).map((category) => (
                  <label key={category.id} className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category.id)}
                      onChange={() => handleCategoryCheckboxChange(category.id)}
                      className="mr-3 text-green-600 focus:ring-green-500"
                    />
                    <span className="text-sm text-gray-700">{category.name}</span>
                  </label>
                ))}
              </div>
              {categories.length > 5 && (
                <button
                  onClick={() => setShowAllCategories(!showAllCategories)}
                  className="text-sm text-green-600 hover:text-green-700 mt-2"
                >
                  {showAllCategories ? 'Show Less' : 'Show All'}
                </button>
              )}
            </div>

            {/* Price Range Filter */}
            <div className="mb-6">
              <h4 className="font-medium text-gray-700 mb-3">Price Range</h4>
              <div className="space-y-2">
                {priceRanges.map((range) => (
                  <label key={range.id} className="flex items-center cursor-pointer hover:bg-gray-50 p-1 rounded">
                    <input
                      type="radio"
                      name="priceRange"
                      value={range.id}
                      checked={priceRange === range.id}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="mr-3 text-green-600 focus:ring-green-500"
                    />
                    <span className="text-sm text-gray-700">{range.name}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Customer Ratings Filter */}
            <div className="mb-6" suppressHydrationWarning>
              <h4 className="text-sm font-medium text-gray-900 mb-3">Customer Ratings</h4>
              <div className="space-y-2" suppressHydrationWarning>
                {ratings.map((rating) => (
                  <label key={rating.id} className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded">
                    <input
                      type="checkbox"
                      checked={selectedRatings.includes(rating.id)}
                      onChange={() => handleRatingCheckboxChange(rating.id)}
                      className="mr-3 text-green-600 focus:ring-green-500"
                    />
                    <div className="flex items-center">
                      <span className="text-sm text-gray-700 mr-2">{rating.name}</span>
                      <div className="flex text-yellow-400 text-sm" suppressHydrationWarning>
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < rating.stars ? 'text-yellow-400' : 'text-gray-300'}>
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Location Filter */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-700 mb-3">Location</h4>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {(showAllLocations ? locations : locations.slice(0, 5)).map((loc) => (
                      <label key={loc.id} className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded">
                        <input
                          type="checkbox"
                          checked={selectedLocations.includes(loc.id)}
                          onChange={() => handleLocationCheckboxChange(loc.id)}
                          className="mr-3 text-green-600 focus:ring-green-500"
                        />
                        <span className="text-sm text-gray-700">{loc.name}</span>
                      </label>
                    ))}
                  </div>
                  {locations.length > 5 && (
                    <button
                      onClick={() => setShowAllLocations(!showAllLocations)}
                      className="text-sm text-green-600 hover:text-green-700 mt-2"
                    >
                      {showAllLocations ? 'Show Less' : 'Show All'}
                    </button>
                  )}
                </div>

              {/* Brand Filter */}
            <div className="mb-6" suppressHydrationWarning>
              <h4 className="text-sm font-medium text-gray-900 mb-3">Brand</h4>
              <div className="space-y-2 max-h-40 overflow-y-auto" suppressHydrationWarning>
                  {brands.map((brand) => (
                    <label key={brand.id} className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand.id)}
                        onChange={() => handleBrandCheckboxChange(brand.id)}
                        className="mr-3 text-green-600 focus:ring-green-500"
                      />
                      <span className="text-sm text-gray-700">{brand.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Availability Filter */}
            <div className="mb-6" suppressHydrationWarning>
              <h4 className="text-sm font-medium text-gray-900 mb-3">Availability</h4>
              <div className="space-y-2" suppressHydrationWarning>
                  {availability.map((avail) => (
                    <label key={avail.id} className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded">
                      <input
                        type="checkbox"
                        checked={selectedAvailability.includes(avail.id)}
                        onChange={() => handleAvailabilityCheckboxChange(avail.id)}
                        className="mr-3 text-green-600 focus:ring-green-500"
                      />
                      <span className="text-sm text-gray-700">{avail.name}</span>
                    </label>
                  ))}
                </div>
              </div>
          </div>

          {/* Main Content */}
          <div className="flex-1" suppressHydrationWarning>
            {/* Active Filters Display */}
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg" suppressHydrationWarning>
              <div className="flex flex-wrap items-center gap-2" suppressHydrationWarning>
                <span className="text-sm text-gray-600">Active filters:</span>
                {selectedCategories.map(categoryId => (
                  <span key={categoryId} className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                    {categories.find(c => c.id === categoryId)?.name}
                  </span>
                ))}
                {priceRange !== 'all' && (
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                    {priceRanges.find(p => p.id === priceRange)?.name}
                  </span>
                )}
                {selectedLocations.map(locationId => (
                  <span key={locationId} className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                    {locations.find(l => l.id === locationId)?.name}
                  </span>
                ))}
                {selectedTags.map(tagId => (
                  <span key={tagId} className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                    {tags.find(t => t.id === tagId)?.name}
                  </span>
                ))}
                {selectedRatings.map(ratingId => (
                  <span key={ratingId} className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                    {ratings.find(r => r.id === ratingId)?.name}
                  </span>
                ))}
                {selectedBrands.map(brandId => (
                  <span key={brandId} className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                    {brands.find(b => b.id === brandId)?.name}
                  </span>
                ))}
                {selectedAvailability.map(availabilityId => (
                  <span key={availabilityId} className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                    {availability.find(a => a.id === availabilityId)?.name}
                  </span>
                ))}
              </div>
            </div>
 
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8" suppressHydrationWarning>
          {[
            {
              name: 'Fresh Apples',
              price: '₹100/kg',
              seller: 'John Doe',
              location: 'Shimla, Himachal Pradesh',
              rating: 4.5,
              reviews: 25,
              featured: true
            },
            {
              name: 'Organic Tomatoes',
              price: '₹50/kg',
              seller: 'Jane Smith',
              location: 'Pune, Maharashtra',
              rating: 4.8,
              reviews: 42,
              featured: true
            },
            {
              name: 'Basmati Rice',
              price: '₹80/kg',
              seller: 'Peter Jones',
              location: 'Karnal, Haryana',
              rating: 4.7,
              reviews: 68,
              featured: false
            },
            {
              name: 'Fresh Milk',
              price: '₹40/litre',
              seller: 'Mary Johnson',
              location: 'Anand, Gujarat',
              rating: 4.9,
              reviews: 112,
              featured: false
            },
            {
              name: 'Chicken Eggs',
              price: '₹60/dozen',
              seller: 'David Williams',
              location: 'Namakkal, Tamil Nadu',
              rating: 4.6,
              reviews: 89,
              featured: false
            },
            {
              name: 'Fresh Salmon',
              price: '₹500/kg',
              seller: 'Sarah Brown',
              location: 'Kochi, Kerala',
              rating: 4.8,
              reviews: 54,
              featured: false
            },
            {
              name: 'Turmeric Powder',
              price: '₹200/kg',
              seller: 'Ramesh Kumar',
              location: 'Erode, Tamil Nadu',
              rating: 4.7,
              reviews: 72,
              featured: false
            },
            {
              name: 'Rose Flowers',
              price: '₹150/bunch',
              seller: 'Sita Devi',
              location: 'Pushkar, Rajasthan',
              rating: 4.9,
              reviews: 98,
              featured: false
            }
          ].map((product, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow" suppressHydrationWarning>
                <div className="relative" suppressHydrationWarning>
                  <div className="bg-gradient-to-br from-green-400 to-blue-500 h-48 flex items-center justify-center text-white text-6xl" suppressHydrationWarning>
                    🍎
                  </div>
                  <div className="absolute top-4 left-4 bg-yellow-500 text-white text-sm px-3 py-1 rounded-full" suppressHydrationWarning>
                    ⭐ Featured
                  </div>
                </div>
                <div className="p-6">
                <h3 className="font-bold text-lg text-gray-800 mb-2">{product.name}</h3>
                <p className="text-green-600 font-bold text-lg mb-2">{product.price}</p>
                <p className="text-gray-600 text-sm mb-4">Sold by {product.seller}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className="flex items-center" suppressHydrationWarning>
                    <span className="mr-1">⭐</span>
                    {product.rating} ({product.reviews} reviews)
                  </span>
                  <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}</div>
          </div>
        </div>

        {/* Mobile Filter Sidebar */}
        {showMobileFilters && (
          <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-50" suppressHydrationWarning>
            <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-lg overflow-y-auto" suppressHydrationWarning>
              <div className="p-6" suppressHydrationWarning>
                <div className="flex items-center justify-between mb-6" suppressHydrationWarning>
                  <h3 className="text-lg font-semibold text-gray-800">Filters</h3>
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Mobile Category Filter */}
                <div className="mb-6" suppressHydrationWarning>
                  <h4 className="font-medium text-gray-700 mb-3">Category</h4>
                  <div className="space-y-3" suppressHydrationWarning>
                    {(showAllCategories ? categories : categories.slice(0, 5)).map((category) => (
                      <label key={category.id} className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded">
                        <input
                          type="checkbox"
                          value={category.id}
                          checked={selectedCategories.includes(category.id)}
                          onChange={() => handleCategoryCheckboxChange(category.id)}
                          className="mr-3 text-green-600 focus:ring-green-500"
                        />
                        <span className="text-sm text-gray-700">{category.name}</span>
                      </label>
                    ))}
                  </div>
                  {categories.length > 5 && (
                    <button
                      onClick={() => setShowAllCategories(!showAllCategories)}
                      className="text-sm text-green-600 hover:text-green-700 mt-2"
                    >
                      {showAllCategories ? 'Show Less' : 'Show All'}
                    </button>
                  )}
                </div>

                {/* Mobile Tag Filter */}
                <div className="mb-6" suppressHydrationWarning>
                  <h4 className="font-medium text-gray-700 mb-3">Tags</h4>
                  <div className="flex flex-wrap gap-2" suppressHydrationWarning>
                    {(showAllTags ? tags : tags.slice(0, 8)).map((tag) => (
                      <label key={tag.id} className="inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          value={tag.id}
                          checked={selectedTags.includes(tag.id)}
                          onChange={() => handleTagCheckboxChange(tag.id)}
                          className="sr-only"
                        />
                        <span className={`px-3 py-1 rounded-full text-sm border transition-colors ${
                          selectedTags.includes(tag.id)
                            ? 'bg-green-600 text-white border-green-600'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-green-500'
                        }`}>
                          {tag.name}
                        </span>
                      </label>
                    ))}
                  </div>
                  {tags.length > 8 && (
                    <button
                      onClick={() => setShowAllTags(!showAllTags)}
                      className="text-sm text-green-600 hover:text-green-700 mt-2"
                    >
                      {showAllTags ? 'Show Less' : 'Show All'}
                    </button>
                  )}
                </div>

                {/* Mobile Price Range Filter */}
                <div className="mb-6" suppressHydrationWarning>
                  <h4 className="font-medium text-gray-700 mb-3">Price Range</h4>
                  <div className="space-y-3" suppressHydrationWarning>
                    {priceRanges.map((range) => (
                      <label key={range.id} className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded">
                        <input
                          type="radio"
                          name="mobile-priceRange"
                          value={range.id}
                          checked={priceRange === range.id}
                          onChange={(e) => setPriceRange(e.target.value)}
                          className="mr-3 text-green-600 focus:ring-green-500"
                        />
                        <span className="text-sm text-gray-700">{range.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Mobile Location Filter */}
                <div className="mb-6" suppressHydrationWarning>
                  <h4 className="font-medium text-gray-700 mb-3">Location</h4>
                  <div className="space-y-3" suppressHydrationWarning>
                    {(showAllLocations ? locations : locations.slice(0, 5)).map((loc) => (
                      <label key={loc.id} className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded">
                        <input
                          type="checkbox"
                          value={loc.id}
                          checked={selectedLocations.includes(loc.id)}
                          onChange={() => handleLocationCheckboxChange(loc.id)}
                          className="mr-3 text-green-600 focus:ring-green-500"
                        />
                        <span className="text-sm text-gray-700">{loc.name}</span>
                      </label>
                    ))}
                  </div>
                  {locations.length > 5 && (
                    <button
                      onClick={() => setShowAllLocations(!showAllLocations)}
                      className="text-sm text-green-600 hover:text-green-700 mt-2"
                    >
                      {showAllLocations ? 'Show Less' : 'Show All'}
                    </button>
                  )}
                </div>

                {/* Mobile Customer Ratings Filter */}
                <div className="mb-6" suppressHydrationWarning>
                  <h4 className="font-medium text-gray-700 mb-3">Customer Ratings</h4>
                  <div className="space-y-3" suppressHydrationWarning>
                    {ratings.map((rating) => (
                      <label key={rating.id} className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded">
                        <input
                          type="checkbox"
                          value={rating.id}
                          checked={selectedRatings.includes(rating.id)}
                          onChange={() => handleRatingCheckboxChange(rating.id)}
                          className="mr-3 text-green-600 focus:ring-green-500"
                        />
                        <span className="flex items-center text-sm text-gray-700" suppressHydrationWarning>
                          {'★'.repeat(rating.stars)}{'☆'.repeat(5 - rating.stars)}
                          <span className="ml-1">{rating.name}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Mobile Brand Filter */}
                <div className="mb-6" suppressHydrationWarning>
                  <h4 className="font-medium text-gray-700 mb-3">Brand</h4>
                  <div className="space-y-3" suppressHydrationWarning>
                    {(showAllBrands ? brands : brands.slice(0, 5)).map((brand) => (
                      <label key={brand.id} className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded">
                        <input
                          type="checkbox"
                          value={brand.id}
                          checked={selectedBrands.includes(brand.id)}
                          onChange={() => handleBrandCheckboxChange(brand.id)}
                          className="mr-3 text-green-600 focus:ring-green-500"
                        />
                        <span className="text-sm text-gray-700">{brand.name}</span>
                      </label>
                    ))}
                  </div>
                  {brands.length > 5 && (
                    <button
                      onClick={() => setShowAllBrands(!showAllBrands)}
                      className="text-sm text-green-600 hover:text-green-700 mt-2"
                    >
                      {showAllBrands ? 'Show Less' : 'Show All'}
                    </button>
                  )}
                </div>

                {/* Mobile Availability Filter */}
                <div className="mb-6" suppressHydrationWarning>
                  <h4 className="font-medium text-gray-700 mb-3">Availability</h4>
                  <div className="space-y-3" suppressHydrationWarning>
                    {availability.map((avail) => (
                      <label key={avail.id} className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded">
                        <input
                          type="checkbox"
                          value={avail.id}
                          checked={selectedAvailability.includes(avail.id)}
                          onChange={() => handleAvailabilityCheckboxChange(avail.id)}
                          className="mr-3 text-green-600 focus:ring-green-500"
                        />
                        <span className="text-sm text-gray-700">{avail.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Mobile Filter Actions */}
                <div className="flex gap-3" suppressHydrationWarning>
                  <button
                  onClick={() => {
                    setSelectedCategories([]);
                    setPriceRange('all');
                    setSelectedLocations([]);
                    setSelectedTags([]);
                    setSelectedRatings([]);
                    setSelectedBrands([]);
                    setSelectedAvailability([]);
                  }}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Clear All
                </button>
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    Apply Filters
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}