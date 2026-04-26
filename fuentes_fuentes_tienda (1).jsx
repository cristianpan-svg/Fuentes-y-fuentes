import { useState, useEffect } from 'react';

export default function FuentesYFuentesStore() {
  const [carrito, setCarrito] = useState([]);
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const total = carrito.reduce((acc, item) => acc + (Number(item.precio.replace(/[$.]/g, '')) * item.cantidad), 0);
  const [tiempo, setTiempo] = useState(86400);
  const reviews = [
    { estrellas: '⭐⭐⭐⭐⭐', texto: 'Excelente calidad y despacho rápido.', nombre: 'María' },
    { estrellas: '⭐⭐⭐⭐⭐', texto: 'Los mejores frutos secos que he probado.', nombre: 'Carlos' },
    { estrellas: '⭐⭐⭐⭐', texto: 'Muy buena atención y productos frescos.', nombre: 'Fernanda' },
    { estrellas: '⭐⭐⭐⭐⭐', texto: 'Llegó todo perfecto y delicioso.', nombre: 'Javiera' },
    { estrellas: '⭐⭐⭐⭐', texto: 'Muy recomendable, volveré a comprar.', nombre: 'Tomás' },
    { estrellas: '⭐⭐⭐⭐⭐', texto: 'Excelente servicio y calidad premium.', nombre: 'Camila' }
  ];
  const [reviewIndex, setReviewIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTiempo((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const reviewTimer = setInterval(() => {
      setReviewIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(reviewTimer);
  }, []);

  const horas = String(Math.floor(tiempo / 3600)).padStart(2, '0');
  const minutos = String(Math.floor((tiempo % 3600) / 60)).padStart(2, '0');
  const segundos = String(tiempo % 60).padStart(2, '0');

  const agregarAlCarrito = (producto) => {
    const existe = carrito.find((item) => item.nombre === producto.nombre);
    if (existe) {
      setCarrito(carrito.map((item) => item.nombre === producto.nombre ? { ...item, cantidad: item.cantidad + 1 } : item));
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  const cambiarCantidad = (nombre, cambio) => {
    setCarrito(carrito.map((item) =>
      item.nombre === nombre
        ? { ...item, cantidad: Math.max(1, item.cantidad + cambio) }
        : item
    ));
  };

  const eliminarDelCarrito = (nombre) => {
    setCarrito(carrito.filter((item) => item.nombre !== nombre));
  };
  const productos = [
    {
      nombre: 'Maní Japonés con Merkén',
      imagen: 'https://lasoberania.cl/wp-content/uploads/2021/12/MANI-JAPONES-CON-MERKEN.jpg',
      precio: '$3.990'
    },
    {
      nombre: 'Mix Premium',
      imagen: 'https://cdn.prod.website-files.com/6421ce75be42e6b8e2158e40/64c42c09af676d5308a7ecdc_64bf5d7041ec4e7c97dbe4bc_picture%2520(2).jpeg',
      precio: '$4.990'
    },
    {
      nombre: 'Castañas de Cajú',
      imagen: 'https://http2.mlstatic.com/D_Q_NP_2X_974365-MLC90931872663_082025-P.webp',
      precio: '$5.990'
    },
    {
      nombre: 'Almendras',
      imagen: 'https://cdnx.jumpseller.com/alimentos-4m1/image/61455033/thumb/1079/1079?1742248715',
      precio: '$4.490'
    },
    {
      nombre: 'Pistachos',
      imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToLF47X1kQqWr9OitDd9BUxzk73dHK3IOV7g&s',
      precio: '$6.490'
    },
    {
      nombre: 'Nueces',
      imagen: 'https://www.australisherbolaria.com/cdn/shop/files/nueces-mariposa_1500x.jpg?v=1693401476',
      precio: '$5.490'
    },
    {
      nombre: 'Avellanas',
      imagen: 'https://cdnx.jumpseller.com/eco-tienda-pewen/image/30706863/avellanaschilenasweb6802.jpg?1701743900',
      precio: '$5.990'
    },
    {
      nombre: 'Pasas',
      imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqS_Iim3i1dpXntXJF0UKR6NhNo2RRrrzbZQ&s',
      precio: '$3.490'
    }
  ];

  return (
    <div className="min-h-screen bg-stone-100 text-stone-800 font-sans">
      <header className="bg-white py-6 shadow-md">
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img src="https://i.imgur.com/PjSzcK3.jpeg" alt="Logo" className="h-24" />
            <h1 className="text-3xl font-bold text-green-900">Fuentes & Fuentes</h1>
          </div>
          <div onClick={() => setCarritoAbierto(!carritoAbierto)} className="text-lg font-bold text-green-900 bg-green-100 px-4 py-2 rounded-xl cursor-pointer relative z-50 hover:scale-105 transition-all duration-300">🛒 {carrito.length} | ${total.toLocaleString('es-CL')}
            {carritoAbierto && <div className="absolute right-0 top-14 bg-white shadow-xl rounded-2xl p-4 w-72 z-50 animate-fade-in">
              <h4 className="font-bold mb-2">Tu carrito</h4>
              {carrito.length === 0 ? <p>Vacío</p> : carrito.map((item, i) => (
                <div key={i} className="text-sm mb-3 border-b pb-2">
                  <p>• {item.nombre}</p>
                  <p>{item.precio}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <button onClick={(e) => {e.stopPropagation(); cambiarCantidad(item.nombre, -1)}} className="bg-gray-200 px-2 rounded">-</button>
                    <span>{item.cantidad}</span>
                    <button onClick={(e) => {e.stopPropagation(); cambiarCantidad(item.nombre, 1)}} className="bg-gray-200 px-2 rounded">+</button>
                    <button onClick={(e) => {e.stopPropagation(); eliminarDelCarrito(item.nombre)}} className="text-red-500 ml-auto">🗑️</button>
                  </div>
                </div>
              ))}
              <p className="font-bold mt-3">Total: ${total.toLocaleString('es-CL')}</p>
              <a href="https://wa.me/56987397084" target="_blank" className="block mt-3 bg-green-600 text-white text-center py-2 rounded-xl">Finalizar compra</a>
            </div>}
          </div>
          <nav className="space-x-6 text-lg text-stone-700">
            <a href="#productos" className="hover:text-green-700">Productos</a>
            <a href="#nosotros" className="hover:text-green-700">Nosotros</a>
            <a href="#contacto" className="hover:text-green-700">Contacto</a>
          </nav>
        </div>
      </header>

      <div className="bg-red-600 text-white text-center py-3 font-bold animate-pulse relative z-0">🎉 ¡20% DE DESCUENTO EN TU PRIMERA COMPRA! Termina en {horas}:{minutos}:{segundos} 🎉</div>

      <section className="bg-gradient-to-r from-green-100 to-amber-100 py-20 text-center">
        <h2 className="text-5xl font-extrabold mb-4 text-green-900">Fuentes de sabor natural</h2>
        <p className="text-xl mb-6">Los mejores frutos secos para compartir y disfrutar.</p>
        <button className="bg-amber-700 text-white px-8 py-3 rounded-2xl shadow hover:bg-amber-800">
          Ver productos
        </button>
      </section>

      <section className="bg-white py-10 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6 text-center">
          <div className="bg-green-50 rounded-2xl p-6 shadow-md">
            <div className="text-4xl mb-3">🌿</div>
            <h4 className="font-bold text-green-900">100% Natural</h4>
            <p className="text-stone-600 text-sm">Sin conservantes ni aditivos</p>
          </div>
          <div className="bg-amber-50 rounded-2xl p-6 shadow-md">
            <div className="text-4xl mb-3">🔥</div>
            <h4 className="font-bold text-amber-700">Frescura Garantizada</h4>
            <p className="text-stone-600 text-sm">Torrefacción reciente</p>
          </div>
          <div className="bg-green-50 rounded-2xl p-6 shadow-md">
            <div className="text-4xl mb-3">💳</div>
            <h4 className="font-bold text-green-900">Pago Seguro</h4>
            <p className="text-stone-600 text-sm">Múltiples métodos de pago</p>
          </div>
          <div className="bg-amber-50 rounded-2xl p-6 shadow-md">
            <div className="text-4xl mb-3">🚚</div>
            <h4 className="font-bold text-amber-700">Envío Gratis</h4>
            <p className="text-stone-600 text-sm">En pedidos mayores a $35.990</p>
          </div>
        </div>
      </section>

      <section id="productos" className="max-w-6xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold text-center mb-10 text-green-900">Nuestros Productos</h3>
        <div className="grid md:grid-cols-4 gap-8">
          {productos.map((producto) => (
            <div key={producto.nombre} className="bg-white rounded-2xl shadow-md p-4 text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <img src={producto.imagen} alt={producto.nombre} className="h-40 mx-auto object-contain mb-4" />
              <h4 className="text-xl font-semibold">{producto.nombre}</h4>
              <p className="text-lg font-bold text-amber-700 mt-2">{producto.precio}</p>
              <button
                onClick={() => agregarAlCarrito(producto)}
                className="mt-4 bg-green-700 text-white px-4 py-2 rounded-xl hover:bg-green-800 hover:scale-105 transition-all duration-300"
              >
                Agregar al carrito
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-amber-50 py-16 px-6 text-center">
        <h3 className="text-3xl font-bold text-green-900 mb-10">⭐ Lo que dicen nuestros clientes</h3>
        <div className="max-w-3xl mx-auto flex items-center justify-center gap-4">
          <button onClick={() => setReviewIndex((prev) => (prev - 1 + reviews.length) % reviews.length)} className="bg-white shadow-md rounded-full w-12 h-12 text-2xl hover:scale-110 transition-all duration-300">←</button>
          <div key={reviewIndex} className="bg-white rounded-2xl shadow-md p-8 transition-all duration-700 ease-in-out transform animate-pulse hover:scale-105 flex-1">
            <p className="text-yellow-500 text-3xl">{reviews[reviewIndex].estrellas}</p>
            <p className="mt-4 text-stone-600 text-lg">“{reviews[reviewIndex].texto}”</p>
            <h4 className="mt-4 font-bold text-xl">— {reviews[reviewIndex].nombre}</h4>
          </div>
          <button onClick={() => setReviewIndex((prev) => (prev + 1) % reviews.length)} className="bg-white shadow-md rounded-full w-12 h-12 text-2xl hover:scale-110 transition-all duration-300">→</button>
        </div>
      </section>

      <section id="nosotros" className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <img src="https://i.imgur.com/PjSzcK3.jpeg" alt="Logo" className="h-20 mx-auto mb-4" />
            <h3 className="text-4xl font-bold mb-4 text-green-900">Nuestra Historia</h3>
            <h4 className="text-2xl font-semibold text-amber-700 mb-6">Quiénes Somos</h4>
            <p className="text-lg text-stone-600 max-w-4xl mx-auto leading-relaxed">
              Fuentes & Fuentes es una empresa familiar dedicada a la comercialización de frutos secos de la más alta calidad desde 2001.
              Fundada por los hermanos Fuentes, nuestra empresa ha crecido manteniendo el compromiso inquebrantable con la calidad y la satisfacción del cliente.
              Trabajamos directamente con productores locales y cooperativas agrícolas, seleccionando personalmente cada lote para garantizar que solo los mejores frutos secos lleguen a tu mesa.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-green-50 rounded-2xl p-8 shadow-md">
              <h5 className="text-4xl font-bold text-green-900">20+</h5>
              <p className="text-lg text-stone-700 mt-2">Años de experiencia</p>
            </div>
            <div className="bg-amber-50 rounded-2xl p-8 shadow-md">
              <h5 className="text-4xl font-bold text-amber-700">50K+</h5>
              <p className="text-lg text-stone-700 mt-2">Clientes satisfechos</p>
            </div>
            <div className="bg-green-50 rounded-2xl p-8 shadow-md">
              <h5 className="text-4xl font-bold text-green-900">100%</h5>
              <p className="text-lg text-stone-700 mt-2">Calidad garantizada</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 px-6 text-center">
        <h3 className="text-2xl font-bold text-green-900 mb-6">💳 Métodos de Pago</h3>
        <div className="flex justify-center gap-8 flex-wrap text-center">
          <div><div className="text-5xl">💳</div><p className="mt-2 font-semibold">Visa</p></div>
          <div><div className="text-5xl">💳</div><p className="mt-2 font-semibold">Mastercard</p></div>
          <div><div className="text-5xl">🏦</div><p className="mt-2 font-semibold">Transferencia</p></div>
          <div><div className="text-5xl">📲</div><p className="mt-2 font-semibold">Mercado Pago</p></div>
          <div><div className="text-5xl">🛍️</div><p className="mt-2 font-semibold">WebPay</p></div>
        </div>
      </section>

      

      <section id="contacto" className="bg-green-100 py-16 px-6 text-center">
        <h3 className="text-3xl font-bold mb-4 text-green-900">Contáctanos</h3>
        <p className="text-lg">📍 Avenida Concha y Toro, Av. San Carlos 1340</p>
        <p className="text-lg">📱 WhatsApp: +56 9 87397084</p>
        <p className="text-lg">✉ fyf.frutossecos@gmail.com</p>
      </section>

      <a href="https://wa.me/56987397084" target="_blank" className="fixed bottom-6 right-6 bg-green-500 text-white text-3xl p-4 rounded-full shadow-lg hover:scale-110 transition">📱</a>

      <footer className="bg-green-900 text-white text-center py-4">
        © 2001 Fuentes & Fuentes LTDA. - Todos los derechos reservados.
      </footer>
    </div>
  );
}
