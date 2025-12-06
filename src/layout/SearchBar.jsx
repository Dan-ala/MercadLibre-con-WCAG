import React, { useState, useEffect, useRef } from 'react';

const categoriesData = [
    { id: 1, name: "Vehículos", sub: ["Carros", "Motos", "Camiones"] },
    { id: 2, name: "Supermercado", sub: ["Despensa", "Bebidas", "Limpieza"] },
    { 
        id: 3, 
        name: "Tecnología", 
        subGroups: [
            { title: "Celulares y Teléfonos", items: ["Celulares y Smartphones", "Accesorios para Celulares", "Smartwatches"] },
            { title: "Computación", items: ["Tablets", "Portátiles", "Computadores", "Impresoras", "Conectividad y Redes"] },
            { title: "Cámaras y Accesorios", items: ["Cámaras", "Accesorios para Cámaras", "Instrumentos Ópticos"] },
        ]
    },
    { id: 4, name: "Hogar y Muebles", sub: ["Muebles", "Decoración", "Cocina"] },
    { id: 5, name: "Deportes y Fitness", sub: ["Ropa deportiva", "Aparatos", "Ciclismo"] },
];

function SearchBar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState(categoriesData[2]); 
    const menuRef = useRef(null);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    
    // WCAG: Cerrar menú con ESC o clic fuera
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setIsMenuOpen(false);
            }
        };
        
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setIsMenuOpen(false);
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('mousedown', handleClickOutside);
        
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="nav-col-mid d-flex flex-column flex-grow-1 px-4">
            
            {/* --- Search Form (Top Half) --- */}
            <form className="d-flex w-100" role="search">
                <input
                    className="form-control nav-search-input"
                    type="search"
                    placeholder="Buscar productos, marcas y más..."
                    aria-label="Search"
                />
                <button className="btn btn-search" type="submit">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="#666"
                        className="bi bi-search"
                        viewBox="0 0 16 16"
                    >
                        <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
                    </svg>
                </button>
            </form>

            {/* --- Navigation Links (Bottom Half) --- */}
            <ul className="nav-menu d-flex list-unstyled mt-3 mb-0 gap-3" ref={menuRef}>
                
                {/* THE CATEGORÍAS DROPDOWN ITEM */}
                <li className="nav-item-dropdown">
                    <button
                        className={`nav-link-btn ${isMenuOpen ? 'active' : ''}`}
                        onClick={toggleMenu}
                        aria-expanded={isMenuOpen}
                        aria-controls="mega-menu"
                        aria-haspopup="true" 
                    >
                        Categorías
                        <span className="dropdown-arrow">▼</span>
                    </button>

                    {/* THE MEGA MENU CONTAINER */}
                    {isMenuOpen && (
                        <div id="mega-menu" className="mega-menu-container">
                            
                            {/* Left Sidebar: Main Categories */}
                            <ul className="mega-menu-sidebar" role="tablist" aria-label="Main Categories">
                                {categoriesData.map((cat) => (
                                    <li key={cat.id} role="presentation">
                                        <button
                                            role="tab" 
                                            aria-selected={activeCategory.id === cat.id}
                                            className={`sidebar-item ${activeCategory.id === cat.id ? 'active' : ''}`}
                                            onMouseEnter={() => setActiveCategory(cat)} 
                                            onFocus={() => setActiveCategory(cat)}      
                                        >
                                            {cat.name}
                                            <span className="arrow-right">›</span>
                                        </button>
                                    </li>
                                ))}
                            </ul>

                            {/* Right Content Area: Subcategories */}
                            <div className="mega-menu-content" role="tabpanel" aria-label="Category Sub-Menu">
                                <h3 className="content-title">{activeCategory.name}</h3>
                                
                                <div className="content-grid">
                                    {activeCategory.subGroups ? (
                                        activeCategory.subGroups.map((group, idx) => (
                                            <div key={idx} className="content-column">
                                                <h4>{group.title}</h4>
                                                <ul>
                                                    {group.items.map(item => (
                                                        <li key={item}><a href="#">{item}</a></li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))
                                    ) : (
                                        <ul className="simple-list">
                                            {activeCategory.sub && activeCategory.sub.map(item => (
                                                <li key={item}><a href="#">{item}</a></li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </li>

                <li><a href="#">Ofertas</a></li>
                <li><a href="#">Cupones</a></li>
                <li><a href="#">Supermercado</a></li>
                <li><a href="#">Moda</a></li>
                <li><a href="#">Vender</a></li>
                <li><a href="#">Ayuda</a></li>
            </ul>
        </div>
    );
}

export default SearchBar;