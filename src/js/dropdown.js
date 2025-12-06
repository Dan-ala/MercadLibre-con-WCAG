const categoriesData = [
  { id: 1, name: "Vehículos", sub: ["Carros", "Motos", "Camiones"] },
  { id: 2, name: "Supermercado", sub: ["Despensa", "Bebidas", "Limpieza"] },
  { 
    id: 3, 
    name: "Tecnología", 
    subGroups: [ // Complex structure for the columns in your image
        { title: "Celulares y Teléfonos", items: ["Celulares y Smartphones", "Accesorios", "Smartwatches"] },
        { title: "Computación", items: ["Tablets", "Portátiles", "Computadores"] },
        { title: "Cámaras", items: ["Cámaras Digitales", "Lentes", "Accesorios"] },
    ]
  },
  { id: 4, name: "Electrodomésticos", sub: ["Refrigeración", "Lavado", "Climatización"] },
  // ... add more as needed
];