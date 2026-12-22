// DATOS DEL LOCAL: lo que queda vacío ("") no se muestra en la página.
const LOCAL = {
  whatsapp: "5491123082303",      // con código de país, solo números. Ej: 54911XXXXXXXX
  direccion: "Mástil de Parque Centenario",     // Ej: calle y altura
  horario: "",       // Ej: Lunes a sábado de 8 a 20
  instagram: "caluen.ba",
  muestra: true      // true = avisa que el catálogo es de prueba. Pasar a false al abrir.
};

// PRODUCTOS: una línea por producto.
// envase: "bolsa", "pote", "frasco" o "caja" (dibujo). fotos: ["fotos/a.jpg", "fotos/b.jpg"] reemplaza al dibujo, en ese orden.
// info: texto que se ve al ampliar la foto (ingredientes, alérgenos).
// Para marcar algo agotado, agregar  agotado: true
const PRODUCTOS = [
  // Merlín: PVP de la lista, redondeado. Precio por caja.
  { id: "merlin-cafe-protein", nombre: "Merlín Café Protein", detalle: "Caja x 14, 55 g c/u", categoria: "Barritas y snacks", precio: 53000, envase: "caja", color: "#6b4226", fotos: ["fotos/merlin-cafe-protein.jpg", "fotos/merlin-cafe-ingredientes.png"], info: "Ingredientes: proteína vegetal, dátiles, pasas de uva, pasta de maní, texturizado de arvejas y esencia natural de café. CONTIENE MANÍ." },
  { id: "merlin-choco-protein", nombre: "Merlín Choco Protein", detalle: "Caja x 14, 55 g c/u", categoria: "Barritas y snacks", precio: 53000, envase: "caja", color: "#5a2d1c", fotos: ["fotos/merlin-choco-protein.jpg", "fotos/merlin-choco-protein-ingredientes.jpg", "fotos/merlin-choco-protein-nutricional.jpg"], info: "Ingredientes: proteína vegetal, dátiles, pasas de uva, pasta de maní, texturizado de arvejas, cacao y esencia natural de cacao. CONTIENE MANÍ. Por barrita de 55 g: 169 kcal, 16 g de proteínas, 16,8 g de carbohidratos, 5,1 g de grasas totales, 5,7 g de fibra, 48 mg de sodio. Sin azúcares añadidos." },
  { id: "merlin-choco-naranja", nombre: "Merlín Choco Naranja", detalle: "Caja de barritas", categoria: "Barritas y snacks", precio: 53000, envase: "caja", color: "#e07a2c" },
  { id: "merlin-lemon-cream", nombre: "Merlín Lemon Cream", detalle: "Caja de barritas", categoria: "Barritas y snacks", precio: 53000, envase: "caja", color: "#e3cf45" },
  { id: "merlin-choco-banana", nombre: "Merlín Choco Banana", detalle: "Caja de barritas", categoria: "Barritas y snacks", precio: 53000, envase: "caja", color: "#e9b93a" },
  { id: "merlin-doble-choco", nombre: "Merlín Doble Choco", detalle: "Caja de barritas", categoria: "Barritas y snacks", precio: 53000, envase: "caja", color: "#3d2015" },
  { id: "merlin-natural", nombre: "Merlín Natural", detalle: "Caja x 14, 35 g c/u", categoria: "Barritas y snacks", precio: 35000, envase: "caja", color: "#b98a4e", fotos: ["fotos/merlin-natural.jpg", "fotos/merlin-natural-ingredientes.jpg", "fotos/merlin-natural-nutricional.jpg"], info: "Ingredientes: dátiles, pasas de uva, almendras, castañas de cajú y saborizante natural de vainilla. PUEDE CONTENER MANÍ. Por barrita de 35 g: 122,3 kcal, 3,2 g de proteínas, 19 g de carbohidratos, 12 g de azúcares totales, 5 g de grasas totales, 3,4 g de fibra, 1,8 mg de sodio. Sin azúcares añadidos." },
  { id: "merlin-avena", nombre: "Merlín Avena", detalle: "Caja x 14, 35 g c/u", categoria: "Barritas y snacks", precio: 35000, envase: "caja", color: "#cda66a", fotos: ["fotos/merlin-avena.jpg", "fotos/merlin-avena-ingredientes.jpg", "fotos/merlin-avena-nutricional.jpg"], info: "Ingredientes: avena, dátiles, almendras, arándanos rojos y esencia natural de frutos rojos. PUEDE CONTENER MANÍ. Por barrita de 35 g: 129 kcal, 3,1 g de proteínas, 23,4 g de carbohidratos, 13,6 g de azúcares totales, 2,6 g de grasas totales, 3 g de fibra, 2 mg de sodio. Sin azúcares añadidos." },
  { id: "merlin-coco", nombre: "Merlín Coco", detalle: "Caja x 14, 35 g c/u", categoria: "Barritas y snacks", precio: 35000, envase: "caja", color: "#7fb7c4", fotos: ["fotos/merlin-coco.jpg", "fotos/merlin-coco-ingredientes.jpg", "fotos/merlin-coco-nutricional.jpg"], info: "Ingredientes: dátiles, pasas de uva, almendras, castañas de cajú, coco rallado y esencia natural de coco. PUEDE CONTENER MANÍ. Por barrita de 35 g: 123,4 kcal, 3,1 g de proteínas, 19,4 g de carbohidratos, 11,7 g de azúcares totales, 5,2 g de grasas totales, 3,2 g de fibra, 2,4 mg de sodio. Sin azúcares añadidos." },
  { id: "merlin-manzana", nombre: "Merlín Manzana Crispy", detalle: "Caja x 14, 35 g c/u", categoria: "Barritas y snacks", precio: 35000, envase: "caja", color: "#7da23f", fotos: ["fotos/merlin-manzana.jpg", "fotos/merlin-manzana-ingredientes.jpg", "fotos/merlin-manzana-nutricional.jpg"], info: "Ingredientes: dátiles, pasas de uva, almendras, castañas de cajú, manzana deshidratada, texturizado de arvejas, canela y esencia natural de manzana. PUEDE CONTENER MANÍ. Por barrita de 35 g: 119 kcal, 5 g de proteínas, 19 g de carbohidratos, 8 g de azúcares totales, 4 g de grasas totales, 4 g de fibra, 24 mg de sodio. Sin azúcares añadidos." },
  { id: "merlin-pochoclos", nombre: "Merlín Pochoclos Proteicos", detalle: "Por unidad", categoria: "Barritas y snacks", precio: 3100, envase: "bolsa", color: "#c8416b" },
  // Star Nutrition: precios de muestra
  { id: "whey-vainilla",  nombre: "Whey Protein",  detalle: "Vainilla, 2 lb",        categoria: "Proteínas",   precio: 104700, envase: "bolsa",  color: "#F2C46D" },
  { id: "whey-chocolate", nombre: "Whey Protein",  detalle: "Chocolate, 2 lb",       categoria: "Proteínas",   precio: 104700, envase: "bolsa",  color: "#8B5E3C" },
  { id: "whey-cookies",   nombre: "Whey Protein",  detalle: "Cookies & cream, 2 lb", categoria: "Proteínas",   precio: 104700, envase: "bolsa",  color: "#86BBD8" },
  { id: "creatina-300",   nombre: "Creatina monohidrato", detalle: "Sin sabor, 300 g", categoria: "Creatina",  precio: 26400,  envase: "bolsa",  color: "#E4572E" },
  { id: "colageno-limon", nombre: "Collagen",      detalle: "Limón, 210 g",          categoria: "Colágeno",    precio: 22800,  envase: "pote",   color: "#D8D44A" },
  { id: "colageno-rojos", nombre: "Collagen",      detalle: "Frutos rojos, 210 g",   categoria: "Colágeno",    precio: 22800,  envase: "pote",   color: "#C8416B" },
  { id: "magnesio-rojos", nombre: "Magnesio",      detalle: "Frutos rojos, 210 g",   categoria: "Magnesio",    precio: 16900,  envase: "pote",   color: "#B5476F" },
  { id: "magnesio-caps",  nombre: "Magnesio 500 mg", detalle: "60 cápsulas",         categoria: "Magnesio",    precio: 18600,  envase: "frasco", color: "#2E86AB" },
  { id: "tnt-blue",       nombre: "TNT Dynamite",  detalle: "Blue raz, 240 g",       categoria: "Pre entreno", precio: 30100,  envase: "pote",   color: "#2E6FD0" },
  { id: "tnt-citrus",     nombre: "TNT Dynamite",  detalle: "Citrus slush, 240 g",   categoria: "Pre entreno", precio: 30100,  envase: "pote",   color: "#F6AE2D" },
  { id: "omega3",         nombre: "Omega 3 Fish Oil", detalle: "60 cápsulas",        categoria: "Vitaminas",   precio: 41000,  envase: "frasco", color: "#F08A3C", fotos: ["fotos/omega3.jpg", "fotos/omega3-info.jpg"], info: "Suplemento dietario a base de aceite de pescado en cápsula. Libre de gluten. Porción: 2 cápsulas (30 porciones por envase). Por porción: omega 3 1000 mg, DHA 400 mg, EPA 300 mg." },
  { id: "vitamina-c",     nombre: "Vitamin C",     detalle: "60 cápsulas",           categoria: "Vitaminas",   precio: 9900,   envase: "frasco", color: "#F6AE2D" }
];
