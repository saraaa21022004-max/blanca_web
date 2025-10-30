import React, { useState } from 'react';
// Importaciones de iconos de Lucide React
import {
  Sun, Leaf, Snowflake, Flower, ShoppingBag, Menu, Heart, Star, X, Search,
} from 'lucide-react';

// --- MOCK DATA (DATOS DE EJEMPLO) ---
const CATEGORIAS_ESTACION = [
  { nombre: 'Verano', icono: Sun, descripcion: 'Frescura y ligereza para el sol.', color: 'text-pink-600', bg: 'bg-pink-100' },
  { nombre: 'Otoño', icono: Leaf, descripcion: 'Capas y texturas acogedoras.', color: 'text-gray-700', bg: 'bg-gray-100' },
  { nombre: 'Invierno', icono: Snowflake, descripcion: 'Abrigo elegante y cálido.', color: 'text-blue-500', bg: 'bg-blue-100' },
  { nombre: 'Primavera', icono: Flower, descripcion: 'Colores vibrantes y florales.', color: 'text-green-500', bg: 'bg-green-100' },
];

const PRODUCTOS_DESTACADOS = [
  // Ropa para todas las estaciones
  { id: 1, nombre: 'Vestido de Gasa', categoria: 'Ropa', precio: '€ 59.99', imagen: 'https://placehold.co/400x500/F472B6/ffffff?text=Vestido+Primavera', temporada: 'Primavera', isNew: true },
  { id: 2, nombre: 'Sudadera Oversize', categoria: 'Ropa', precio: '€ 45.00', imagen: 'https://placehold.co/400x500/FECACA/A8006F?text=Sudadera+Invierno', temporada: 'Invierno', isNew: false },
  { id: 3, nombre: 'Conjunto Lino', categoria: 'Ropa', precio: '€ 79.90', imagen: 'https://placehold.co/400x500/F9A8D4/ffffff?text=Conjunto+Verano', temporada: 'Verano', isNew: true },
  { id: 4, nombre: 'Trench Coat', categoria: 'Ropa', precio: '€ 119.50', imagen: 'https://placehold.co/400x500/D1D5DB/1F2937?text=Abrigo+Otoño', temporada: 'Otoño', isNew: false },
  // Accesorios
  { id: 5, nombre: 'Bolso Cruzado Rosa', categoria: 'Accesorio', precio: '€ 35.99', imagen: 'https://placehold.co/400x500/EC4899/ffffff?text=Bolso+Accesorio', temporada: 'General', isNew: true },
  { id: 6, nombre: 'Pendientes Minimalistas', categoria: 'Accesorio', precio: '€ 18.00', imagen: 'https://placehold.co/400x500/FCE7F6/9D174D?text=Joyeria+Accesorio', temporada: 'General', isNew: false },
];

// --- COMPONENTE DE TARJETA DE PRODUCTO ---
const ProductCard = ({ producto }) => (
  <div className="bg-white shadow-xl rounded-xl overflow-hidden transform transition duration-300 hover:shadow-2xl hover:scale-[1.02] border border-gray-100">
    {/* Imagen y Etiqueta de Nuevo */}
    <div className="relative">
      {/* Fallback de imagen de placeholder */}
      <img
        src={producto.imagen}
        alt={producto.nombre}
        className="w-full h-80 object-cover"
        onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x500/FBBF24/ffffff?text=Placeholder'; }}
      />
      {producto.isNew && (
        <span className="absolute top-3 left-3 bg-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md z-10">
          Nuevo
        </span>
      )}
      <button
        aria-label={`Añadir a favoritos ${producto.nombre}`}
        className="absolute top-3 right-3 p-2 bg-white rounded-full text-pink-500 hover:text-white hover:bg-pink-500 transition duration-200 shadow-lg"
      >
        <Heart size={18} />
      </button>
    </div>

    {/* Detalles del Producto */}
    <div className="p-4 sm:p-5 text-center">
      <p className="text-xs font-semibold uppercase text-gray-500 mb-1">{producto.categoria}</p>
      <h3 className="text-xl font-bold text-gray-800 hover:text-pink-600 transition duration-200">
        {producto.nombre}
      </h3>
      <p className="mt-2 text-2xl font-extrabold text-pink-600">{producto.precio}</p>
      <button className="mt-4 w-full bg-pink-500 text-white py-2.5 rounded-lg font-semibold hover:bg-pink-600 transition duration-300 shadow-md shadow-pink-200">
        Añadir al Carrito
      </button>
    </div>
  </div>
);

// --- COMPONENTE PRINCIPAL DE LA APLICACIÓN ---
const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Componente de Navegación
  const NavLink = ({ children }) => (
    <a href={`#${children.toLowerCase().replace(/ /g, '-')}`} className="text-gray-700 hover:text-pink-500 font-medium transition duration-200 block py-2 md:py-0 md:inline-block md:ml-6">
      {children}
    </a>
  );

  // Encabezado (Header)
  const Header = () => (
    <header className="bg-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2 text-2xl font-extrabold tracking-tight text-pink-600">
            <ShoppingBag className="text-pink-500" size={28} />
            <span>MODA PINK</span>
          </a>

          {/* Menú de Escritorio */}
          <nav className="hidden md:flex items-center space-x-6">
            <NavLink>Inicio</NavLink>
            <NavLink>Ropa</NavLink>
            <NavLink>Accesorios</NavLink>
            <NavLink>Estaciones</NavLink>
            <NavLink>Contacto</NavLink>
          </nav>

          {/* Iconos de Usuario y Carrito */}
          <div className="flex items-center space-x-4">
            <button aria-label="Buscar" className="p-2 text-gray-600 hover:text-pink-500 rounded-full transition duration-200">
              <Search size={20} />
            </button>
            <button aria-label="Ver Carrito" className="p-2 text-gray-600 hover:text-pink-500 rounded-full transition duration-200 relative">
              <ShoppingBag size={20} />
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-pink-500 rounded-full">3</span>
            </button>

            {/* Botón de Menú Móvil */}
            <button
              aria-label="Abrir Menú"
              className="md:hidden p-2 text-gray-600 hover:text-pink-500 transition duration-200"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú Móvil Desplegable */}
      {isMenuOpen && (
        <div className="md:hidden bg-pink-50 p-4 shadow-inner">
          <nav className="flex flex-col space-y-2">
            <NavLink>Inicio</NavLink>
            <NavLink>Ropa</NavLink>
            <NavLink>Accesorios</NavLink>
            <NavLink>Estaciones</NavLink>
            <NavLink>Contacto</NavLink>
          </nav>
        </div>
      )}
    </header>
  );

  // Sección Principal (Hero)
  const HeroSection = () => (
    <section id="inicio" className="bg-pink-50 py-16 sm:py-24 text-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          {/* Texto y CTA */}
          <div className="lg:w-1/2 lg:pr-10 text-center lg:text-left">
            <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
              Estilo <span className="text-pink-600">Único</span> para Ti y Tu Edad
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
              Descubre la moda más actual para adultos y adolescentes. Prendas para toda temporada acompañadas de los accesorios perfectos.
            </p>
            <div className="flex justify-center lg:justify-start space-x-4">
              <a href="#ropa" className="bg-pink-600 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg shadow-pink-300 hover:bg-pink-700 transition duration-300 transform hover:scale-105">
                Comprar Ahora
              </a>
              <a href="#accesorios" className="bg-white text-pink-600 border border-pink-600 px-8 py-3 rounded-full text-lg font-semibold hover:bg-pink-600 hover:text-white transition duration-300">
                Ver Accesorios
              </a>
            </div>
          </div>
          {/* Imagen de Moda */}
          <div className="lg:w-1/2 mt-10 lg:mt-0">
            
          </div>
        </div>
      </div>
    </section>
  );

  // Sección de Categorías por Estación
  const EstacionesSection = () => (
    <section id="estaciones" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
          Moda para Cada <span className="text-pink-500">Estación</span>
        </h2>
        <p className="text-gray-600 mb-12 max-w-3xl mx-auto">
          Desde los días soleados de verano hasta las noches frías de invierno, tenemos el look perfecto.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {CATEGORIAS_ESTACION.map((cat, index) => (
            <div
              key={index}
              className={`p-6 rounded-xl shadow-lg transform transition duration-300 hover:shadow-2xl hover:translate-y-[-5px] cursor-pointer ${cat.bg}`}
            >
              <cat.icono size={36} className={`mx-auto mb-3 ${cat.color}`} />
              <h3 className="text-lg font-bold text-gray-800 mb-1">{cat.nombre}</h3>
              <p className="text-sm text-gray-600">{cat.descripcion}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Sección de Productos (Ropa y Accesorios)
  const ProductosSection = () => (
    <section id="productos" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2">
            Nuestros <span className="text-pink-500">Destacados</span>
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Ropa y los accesorios que marcan tendencia, todo en tonos modernos de rosa y blanco.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {PRODUCTOS_DESTACADOS.map((producto) => (
            <ProductCard key={producto.id} producto={producto} />
          ))}
        </div>
      </div>
    </section>
  );

  // Pie de Página (Footer)
  const Footer = () => (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-lg font-bold mb-4 text-pink-400">MODA PINK</h4>
            <p className="text-sm text-gray-400">Tu destino de moda juvenil y moderna. Estilo y calidad en cada prenda.</p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Información</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-pink-300 transition duration-200">Sobre Nosotros</a></li>
              <li><a href="#" className="hover:text-pink-300 transition duration-200">Términos y Condiciones</a></li>
              <li><a href="#" className="hover:text-pink-300 transition duration-200">Política de Privacidad</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Ayuda</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-pink-300 transition duration-200">Preguntas Frecuentes</a></li>
              <li><a href="#" className="hover:text-pink-300 transition duration-200">Envíos y Devoluciones</a></li>
              <li><a href="#" className="hover:text-pink-300 transition duration-200">Contáctanos</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-lg font-bold mb-4">Síguenos</h4>
            <div className="flex space-x-4">
              {/* Iconos de Redes Sociales (Placeholders) */}
              <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-pink-400"><Heart size={20} /></a>
              <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-pink-400"><Star size={20} /></a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} MODA PINK. Todos los derechos reservados. Diseñado con ❤️ y Tailwind.
        </div>
      </div>
    </footer>
  );

  return (
    // Contenedor principal de la aplicación, utiliza la fuente Inter
    <div className="min-h-screen bg-white font-[Inter] antialiased">
      {/* Carga de Tailwind CSS, crucial para que los estilos funcionen */}
      <script src="https://cdn.tailwindcss.com"></script>

      <Header />
      <main>
        <HeroSection />
        <EstacionesSection />
        <ProductosSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
