/**
 * Banco de palabras en español para el juego Código Secreto
 * Total: 260+ palabras organizadas por categorías
 */

/**
 * Banco de palabras por defecto
 */
export const DEFAULT_WORD_BANK: string[] = [
  // Animales (30)
  'PERRO',
  'GATO',
  'LEÓN',
  'TIGRE',
  'ELEFANTE',
  'JIRAFA',
  'MONO',
  'CABALLO',
  'VACA',
  'CERDO',
  'OVEJA',
  'GALLINA',
  'PATO',
  'ÁGUILA',
  'BÚHO',
  'LORO',
  'SERPIENTE',
  'COCODRILO',
  'TIBURÓN',
  'BALLENA',
  'DELFÍN',
  'PULPO',
  'ARAÑA',
  'HORMIGA',
  'ABEJA',
  'MARIPOSA',
  'MOSQUITO',
  'RATÓN',
  'CONEJO',
  'ZORRO',
  
  // Objetos cotidianos (30)
  'MESA',
  'SILLA',
  'CAMA',
  'SOFÁ',
  'LÁMPARA',
  'ESPEJO',
  'RELOJ',
  'TELÉFONO',
  'COMPUTADORA',
  'TELEVISIÓN',
  'RADIO',
  'LIBRO',
  'LÁPIZ',
  'PAPEL',
  'TIJERAS',
  'CUCHILLO',
  'TENEDOR',
  'CUCHARA',
  'PLATO',
  'VASO',
  'TAZA',
  'BOTELLA',
  'LLAVE',
  'PUERTA',
  'VENTANA',
  'CORTINA',
  'ALMOHADA',
  'MANTA',
  'TOALLA',
  'JABÓN',
  
  // Naturaleza (30)
  'SOL',
  'LUNA',
  'ESTRELLA',
  'NUBE',
  'LLUVIA',
  'NIEVE',
  'VIENTO',
  'TRUENO',
  'RAYO',
  'ARCOÍRIS',
  'MAR',
  'OCÉANO',
  'RÍO',
  'LAGO',
  'MONTAÑA',
  'VOLCÁN',
  'BOSQUE',
  'SELVA',
  'DESIERTO',
  'PLAYA',
  'ISLA',
  'ÁRBOL',
  'FLOR',
  'ROSA',
  'HOJA',
  'RAMA',
  'RAÍZ',
  'SEMILLA',
  'FRUTO',
  'HIERBA',
  
  // Alimentos (30)
  'PAN',
  'AGUA',
  'LECHE',
  'QUESO',
  'MANTEQUILLA',
  'HUEVO',
  'CARNE',
  'POLLO',
  'PESCADO',
  'ARROZ',
  'PASTA',
  'SOPA',
  'ENSALADA',
  'PIZZA',
  'HAMBURGUESA',
  'CHOCOLATE',
  'HELADO',
  'PASTEL',
  'GALLETA',
  'CARAMELO',
  'MANZANA',
  'NARANJA',
  'PLÁTANO',
  'UVA',
  'FRESA',
  'SANDÍA',
  'MELÓN',
  'PIÑA',
  'MANGO',
  'PERA',
  
  // Profesiones (25)
  'MÉDICO',
  'ENFERMERA',
  'PROFESOR',
  'ESTUDIANTE',
  'INGENIERO',
  'ARQUITECTO',
  'ABOGADO',
  'JUEZ',
  'POLICÍA',
  'BOMBERO',
  'SOLDADO',
  'PILOTO',
  'MARINERO',
  'CHEF',
  'CAMARERO',
  'ARTISTA',
  'MÚSICO',
  'ACTOR',
  'ESCRITOR',
  'PERIODISTA',
  'FOTÓGRAFO',
  'PINTOR',
  'ESCULTOR',
  'BAILARÍN',
  'DEPORTISTA',
  
  // Lugares (25)
  'CASA',
  'EDIFICIO',
  'ESCUELA',
  'UNIVERSIDAD',
  'HOSPITAL',
  'FARMACIA',
  'TIENDA',
  'MERCADO',
  'BANCO',
  'OFICINA',
  'FÁBRICA',
  'MUSEO',
  'TEATRO',
  'CINE',
  'PARQUE',
  'JARDÍN',
  'ESTADIO',
  'GIMNASIO',
  'PISCINA',
  'BIBLIOTECA',
  'IGLESIA',
  'TEMPLO',
  'CASTILLO',
  'TORRE',
  'PUENTE',
  
  // Transporte (20)
  'COCHE',
  'AUTOBÚS',
  'TREN',
  'METRO',
  'AVIÓN',
  'HELICÓPTERO',
  'BARCO',
  'SUBMARINO',
  'BICICLETA',
  'MOTOCICLETA',
  'CAMIÓN',
  'TAXI',
  'AMBULANCIA',
  'COHETE',
  'GLOBO',
  'PARACAÍDAS',
  'PATINETA',
  'PATINES',
  'TRINEO',
  'CANOA',
  
  // Ropa y accesorios (20)
  'CAMISA',
  'PANTALÓN',
  'VESTIDO',
  'FALDA',
  'CHAQUETA',
  'ABRIGO',
  'SUÉTER',
  'ZAPATO',
  'BOTA',
  'SANDALIA',
  'CALCETÍN',
  'GUANTE',
  'BUFANDA',
  'GORRO',
  'SOMBRERO',
  'GAFAS',
  'RELOJ',
  'COLLAR',
  'ANILLO',
  'PULSERA',
  
  // Deportes y juegos (20)
  'FÚTBOL',
  'BALONCESTO',
  'TENIS',
  'VOLEIBOL',
  'BÉISBOL',
  'GOLF',
  'NATACIÓN',
  'ATLETISMO',
  'CICLISMO',
  'BOXEO',
  'KARATE',
  'YOGA',
  'AJEDREZ',
  'DAMAS',
  'CARTAS',
  'DADOS',
  'ROMPECABEZAS',
  'VIDEOJUEGO',
  'PELOTA',
  'RAQUETA',
  
  // Colores y formas (15)
  'ROJO',
  'AZUL',
  'VERDE',
  'AMARILLO',
  'NARANJA',
  'MORADO',
  'ROSA',
  'NEGRO',
  'BLANCO',
  'GRIS',
  'CÍRCULO',
  'CUADRADO',
  'TRIÁNGULO',
  'RECTÁNGULO',
  'ESTRELLA',
  
  // Conceptos abstractos (15)
  'AMOR',
  'PAZ',
  'GUERRA',
  'LIBERTAD',
  'JUSTICIA',
  'VERDAD',
  'MENTIRA',
  'TIEMPO',
  'ESPACIO',
  'ENERGÍA',
  'FUERZA',
  'PODER',
  'SUEÑO',
  'REALIDAD',
  'FANTASÍA',
];

/**
 * Obtiene el banco de palabras completo
 */
export function getDefaultWordBank(): string[] {
  return [...DEFAULT_WORD_BANK];
}

/**
 * Obtiene el tamaño del banco de palabras por defecto
 */
export function getWordBankSize(): number {
  return DEFAULT_WORD_BANK.length;
}

/**
 * Valida que una palabra sea válida para el juego
 */
export function isValidWord(word: string): boolean {
  if (!word || typeof word !== 'string') {
    return false;
  }
  
  const trimmed = word.trim().toUpperCase();
  
  // Verificar longitud
  if (trimmed.length < 2 || trimmed.length > 20) {
    return false;
  }
  
  // Verificar caracteres válidos (letras, espacios, guiones)
  const validWordRegex = /^[A-ZÁÉÍÓÚÑ\s\-]+$/;
  return validWordRegex.test(trimmed);
}

/**
 * Normaliza una palabra (trim, uppercase)
 */
export function normalizeWord(word: string): string {
  return word.trim().toUpperCase();
}

/**
 * Verifica si una palabra está en el banco
 */
export function isWordInBank(word: string, wordBank: string[]): boolean {
  const normalized = normalizeWord(word);
  return wordBank.some(w => normalizeWord(w) === normalized);
}

/**
 * Combina el banco por defecto con palabras personalizadas
 */
export function mergeWordBanks(
  customWords: string[],
  replaceDefault: boolean
): string[] {
  if (replaceDefault) {
    // Usar solo palabras personalizadas
    return customWords.map(normalizeWord);
  }
  
  // Combinar ambos bancos, eliminando duplicados
  const combined = [...DEFAULT_WORD_BANK, ...customWords.map(normalizeWord)];
  return Array.from(new Set(combined));
}

/**
 * Filtra palabras inválidas de un array
 */
export function filterValidWords(words: string[]): string[] {
  return words.filter(isValidWord).map(normalizeWord);
}

/**
 * Obtiene palabras aleatorias del banco
 */
export function getRandomWords(wordBank: string[], count: number): string[] {
  if (count > wordBank.length) {
    throw new Error(`No hay suficientes palabras en el banco. Requeridas: ${count}, Disponibles: ${wordBank.length}`);
  }
  
  const shuffled = [...wordBank].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// Made with Bob
