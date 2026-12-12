const fs = require('fs');
const path = require('path');
const https = require('https');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const UPLOADS_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR);

const images = [
    { name: 'penthouse.jpg', url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800' },
    { name: 'mansion.jpg', url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800' },
    { name: 'frances.jpg', url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800' },
    { name: 'loft.jpg', url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800' },
    { name: 'moderna.jpg', url: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=800' },
    { name: 'oficina_p.jpg', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800' },
    { name: 'local_c.jpg', url: 'https://images.unsplash.com/photo-1555529771-122e5d9f2341?q=80&w=800' },
    { name: 'industrial.jpg', url: 'https://images.unsplash.com/photo-1524230572899-a752b3835840?q=80&w=800' },
    { name: 'depto_p.jpg', url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800' },
    { name: 'terraza.jpg', url: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=800' },
    { name: 'quinta.jpg', url: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?q=80&w=800' },
    { name: 'caballito.jpg', url: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=800' },
    { name: 'startup.jpg', url: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?q=80&w=800' },
    { name: 'restaurante.jpg', url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800' },
    { name: 'duplex.jpg', url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800' }
];

function download(url, dest) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        https.get(url, (response) => {
            response.pipe(file);
            file.on('finish', () => {
                file.close();
                resolve();
            });
        }).on('error', (err) => {
            fs.unlink(dest, () => { });
            reject(err);
        });
    });
}

const propiedades = [
    { titulo: 'Penthouse de Lujo Puerto Madero', desc: 'Vistas panorámicas al río. Terminaciones de mármol.', operacion: 'Venta', inmueble: 'Departamento', moneda: 'USD', precio: 1250000, calle: 'Azucena Villaflor', altura: '450', barrio: 'Puerto Madero', img: 'penthouse.jpg', destacada: true, supTotal: 320, supCubierta: 260, amb: 5, dorm: 3, banos: 4, coch: 2 },
    { titulo: 'Mansión Minimalista Nordelta', desc: 'Piscina infinity y muelle propio.', operacion: 'Venta', inmueble: 'Casa', moneda: 'USD', precio: 890000, calle: 'Av. de los Lagos', altura: '1200', barrio: 'Nordelta', img: 'mansion.jpg', destacada: true, supTotal: 650, supCubierta: 420, amb: 6, dorm: 4, banos: 5, coch: 3 },
    { titulo: 'Petit Hotel Recoleta', desc: 'Joyas arquitectónica reciclada.', operacion: 'Venta', inmueble: 'Casa', moneda: 'USD', precio: 2100000, calle: 'Av. Alvear', altura: '1850', barrio: 'Recoleta', img: 'frances.jpg', destacada: true, supTotal: 540, supCubierta: 480, amb: 8, dorm: 5, banos: 5, coch: 2 },
    { titulo: 'Loft Industrial San Telmo', desc: 'Techos altos, vigas a la vista.', operacion: 'Venta', inmueble: 'Departamento', moneda: 'USD', precio: 175000, calle: 'Defensa', altura: '920', barrio: 'San Telmo', img: 'loft.jpg', destacada: false, supTotal: 95, supCubierta: 88, amb: 2, dorm: 1, banos: 1, coch: 0 },
    { titulo: 'Casa Moderna Villa Urquiza', desc: 'Construcción nueva con paneles solares.', operacion: 'Venta', inmueble: 'Casa', moneda: 'USD', precio: 420000, calle: 'Holmberg', altura: '2340', barrio: 'Villa Urquiza', img: 'moderna.jpg', destacada: false, supTotal: 240, supCubierta: 190, amb: 4, dorm: 3, banos: 3, coch: 2 },
    { titulo: 'Oficina Premium Catalinas', desc: 'Planta libre en torre de categoría.', operacion: 'Alquiler', inmueble: 'Oficina', moneda: 'USD', precio: 4500, calle: 'Av. Eduardo Madero', altura: '900', barrio: 'Retiro', img: 'oficina_p.jpg', destacada: false, supTotal: 210, supCubierta: 210, amb: 4, dorm: 0, banos: 2, coch: 2 },
    { titulo: 'Local Comercial Barrio Norte', desc: 'Gran visibilidad sobre Av. Santa Fe.', operacion: 'Alquiler', inmueble: 'Local', moneda: 'ARS', precio: 2800000, calle: 'Av. Santa Fe', altura: '2150', barrio: 'Barrio Norte', img: 'local_c.jpg', destacada: false, supTotal: 140, supCubierta: 140, amb: 2, dorm: 0, banos: 2, coch: 0 },
    { titulo: 'Lote Industrial Ezeiza', desc: 'Terreno nivelado en parque industrial.', operacion: 'Venta', inmueble: 'Lote', moneda: 'USD', precio: 150000, calle: 'Ruta 205 Km', altura: '41', barrio: 'Ezeiza', img: 'industrial.jpg', destacada: false, supTotal: 2500, supCubierta: 0, amb: 0, dorm: 0, banos: 0, coch: 0 },
    { titulo: 'Depto Moderno Palermo', desc: 'A pasos de Plaza Cortázar con amenities.', operacion: 'Alquiler', inmueble: 'Departamento', moneda: 'USD', precio: 1800, calle: 'Honduras', altura: '4850', barrio: 'Palermo Soho', img: 'depto_p.jpg', destacada: false, supTotal: 85, supCubierta: 76, amb: 3, dorm: 2, banos: 2, coch: 1 },
    { titulo: 'Duplex con Terraza Belgrano', desc: 'Parrilla propia y muy luminoso.', operacion: 'Alquiler', inmueble: 'Departamento', moneda: 'USD', precio: 2200, calle: 'Echeverría', altura: '1980', barrio: 'Belgrano C', img: 'terraza.jpg', destacada: false, supTotal: 145, supCubierta: 110, amb: 4, dorm: 3, banos: 2, coch: 1 },
    { titulo: 'Casa Quinta Olivos', desc: 'Ideal familia con gran jardín.', operacion: 'Alquiler', inmueble: 'Casa', moneda: 'USD', precio: 2800, calle: 'Av. del Libertador', altura: '2740', barrio: 'Olivos', img: 'quinta.jpg', destacada: false, supTotal: 480, supCubierta: 260, amb: 5, dorm: 4, banos: 3, coch: 2 },
    { titulo: 'Depto Minimalista Caballito', desc: 'Ubicación estratégica cerca del subte.', operacion: 'Venta', inmueble: 'Departamento', moneda: 'USD', precio: 135000, calle: 'Av. Pedro Goyena', altura: '640', barrio: 'Caballito', img: 'caballito.jpg', destacada: false, supTotal: 68, supCubierta: 60, amb: 3, dorm: 2, banos: 1, coch: 1 },
    { titulo: 'Oficina Coworking Nuñez', desc: 'Espacio moderno para startups.', operacion: 'Alquiler', inmueble: 'Oficina', moneda: 'ARS', precio: 1650000, calle: 'Av. del Libertador', altura: '7420', barrio: 'Nuñez', img: 'startup.jpg', destacada: false, supTotal: 120, supCubierta: 120, amb: 3, dorm: 0, banos: 2, coch: 1 },
    { titulo: 'Restaurante Las Cañitas', desc: 'Equipado a nuevo para gastronomía.', operacion: 'Alquiler', inmueble: 'Local', moneda: 'USD', precio: 4200, calle: 'Báez', altura: '310', barrio: 'Las Cañitas', img: 'restaurante.jpg', destacada: false, supTotal: 230, supCubierta: 190, amb: 3, dorm: 0, banos: 3, coch: 0 },
    { titulo: 'Duplex de Categoría Martinez', desc: 'Cerca del río en zona exclusiva.', operacion: 'Venta', inmueble: 'Casa', moneda: 'USD', precio: 360000, calle: 'Alvear', altura: '520', barrio: 'Martinez', img: 'duplex.jpg', destacada: false, supTotal: 185, supCubierta: 150, amb: 4, dorm: 3, banos: 3, coch: 2 }
];

async function main() {
    console.log('--- Limpiando datos previos ---');
    await prisma.imagenes_propiedad.deleteMany();
    await prisma.propiedades.deleteMany();

    console.log('--- Descargando imágenes ---');
    for (const img of images) {
        console.log(`Descargando ${img.name}...`);
        await download(img.url, path.join(UPLOADS_DIR, img.name));
    }

    console.log('--- Insertando propiedades ---');
    for (const p of propiedades) {
        const nueva = await prisma.propiedades.create({
            data: {
                usuario_id: 1, // Usuario admin
                titulo: p.titulo,
                descripcion: p.desc,
                tipo_operacion: p.operacion,
                tipo_inmueble: p.inmueble,
                precio: p.precio,
                moneda: p.moneda,
                calle: p.calle,
                altura: p.altura,
                barrio: p.barrio,
                ciudad: 'Buenos Aires',
                estado: 'disponible',
                destacada: p.destacada,
                superficie_total: p.supTotal,
                superficie_cubierta: p.supCubierta,
                ambientes: p.amb,
                dormitorios: p.dorm,
                banos: p.banos,
                cocheras: p.coch,
                imagenes_propiedad: {
                    create: {
                        url_imagen: `/uploads/${p.img}`,
                        es_principal: true
                    }
                }
            }
        });
        console.log(`Propiedad creada: ${nueva.titulo}`);
    }
}

main().catch(console.error).finally(() => prisma.$disconnect());
