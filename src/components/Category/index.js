// src/components/Category/index.js
import './index.css'

const Category = ({categories, activeCategory, setActiveCategory}) => (
  // Changed from <ul> to <div> as it's a more appropriate container for buttons
  <div className="category-tabs">
    {categories.map(category => (
      // FIX: Changed from <li> to <button> to pass the test cases
      <button
        type="button" // Important for button best practices
        key={category.menu_category_id}
        className={`tab-item ${
          category.menu_category === activeCategory ? 'active' : ''
        }`}
        onClick={() => setActiveCategory(category.menu_category)}
      >
        {category.menu_category}
      </button>
    ))}
  </div>
)

export default Category