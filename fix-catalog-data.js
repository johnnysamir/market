const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const catalogUpdates = [
    {
        titulo: 'Penthouse de Lujo Puerto Madero',
        moneda: 'USD', precio: 1250000,
        calle: 'Azucena Villaflor', altura: '450',
        superficie_total: 320, superficie_cubierta: 260,
        ambientes: 5, dormitorios: 3, banos: 4, cocheras: 2
    },
    {
        titulo: 'Mansión Minimalista Nordelta',
        moneda: 'USD', precio: 890000,
        calle: 'Av. de los Lagos', altura: '1200',
        superficie_total: 650, superficie_cubierta: 420,
        ambientes: 6, dormitorios: 4, banos: 5, cocheras: 3
    },
    {
        titulo: 'Petit Hotel Recoleta',
        moneda: 'USD', precio: 2100000,
        calle: 'Av. Alvear', altura: '1850',
        superficie_total: 540, superficie_cubierta: 480,
        ambientes: 8, dormitorios: 5, banos: 5, cocheras: 2
    },
    {
        titulo: 'Loft Industrial San Telmo',
        moneda: 'USD', precio: 175000,
        calle: 'Defensa', altura: '920',
        superficie_total: 95, superficie_cubierta: 88,
        ambientes: 2, dormitorios: 1, banos: 1, cocheras: 0
    },
    {
        titulo: 'Casa Moderna Villa Urquiza',
        moneda: 'USD', precio: 420000,
        calle: 'Holmberg', altura: '2340',
        superficie_total: 240, superficie_cubierta: 190,
        ambientes: 4, dormitorios: 3, banos: 3, cocheras: 2
    },
    {
        titulo: 'Oficina Premium Catalinas',
        moneda: 'USD', precio: 4500,
        calle: 'Av. Eduardo Madero', altura: '900',
        superficie_total: 210, superficie_cubierta: 210,
        ambientes: 4, dormitorios: 0, banos: 2, cocheras: 2
    },
    {
        titulo: 'Local Comercial Barrio Norte',
        moneda: 'ARS', precio: 2800000,
        calle: 'Av. Santa Fe', altura: '2150',
        superficie_total: 140, superficie_cubierta: 140,
        ambientes: 2, dormitorios: 0, banos: 2, cocheras: 0
    },
    {
        titulo: 'Lote Industrial Ezeiza',
        moneda: 'USD', precio: 150000,
        calle: 'Ruta 205 Km', altura: '41',
        superficie_total: 2500, superficie_cubierta: 0,
        ambientes: 0, dormitorios: 0, banos: 0, cocheras: 0
    },
    {
        titulo: 'Depto Moderno Palermo',
        moneda: 'USD', precio: 1800,
        calle: 'Honduras', altura: '4850',
        superficie_total: 85, superficie_cubierta: 76,
        ambientes: 3, dormitorios: 2, banos: 2, cocheras: 1
    },
    {
        titulo: 'Duplex con Terraza Belgrano',
        moneda: 'USD', precio: 2200,
        calle: 'Echeverría', altura: '1980',
        superficie_total: 145, superficie_cubierta: 110,
        ambientes: 4, dormitorios: 3, banos: 2, cocheras: 1
    },
    {
        titulo: 'Casa Quinta Olivos',
        moneda: 'USD', precio: 2800,
        calle: 'Av. del Libertador', altura: '2740',
        superficie_total: 480, superficie_cubierta: 260,
        ambientes: 5, dormitorios: 4, banos: 3, cocheras: 2
    },
    {
        titulo: 'Depto Minimalista Caballito',
        moneda: 'USD', precio: 135000,
        calle: 'Av. Pedro Goyena', altura: '640',
        superficie_total: 68, superficie_cubierta: 60,
        ambientes: 3, dormitorios: 2, banos: 1, cocheras: 1
    },
    {
        titulo: 'Oficina Coworking Nuñez',
        moneda: 'ARS', precio: 1650000,
        calle: 'Av. del Libertador', altura: '7420',
        superficie_total: 120, superficie_cubierta: 120,
        ambientes: 3, dormitorios: 0, banos: 2, cocheras: 1
    },
    {
        titulo: 'Restaurante Las Cañitas',
        moneda: 'USD', precio: 4200,
        calle: 'Báez', altura: '310',
        superficie_total: 230, superficie_cubierta: 190,
        ambientes: 3, dormitorios: 0, banos: 3, cocheras: 0
    },
    {
        titulo: 'Duplex de Categoría Martinez',
        moneda: 'USD', precio: 360000,
        calle: 'Alvear', altura: '520',
        superficie_total: 185, superficie_cubierta: 150,
        ambientes: 4, dormitorios: 3, banos: 3, cocheras: 2
    }
];

async function main() {
    let updated = 0;
    for (const item of catalogUpdates) {
        const { titulo, ...fields } = item;
        const result = await prisma.propiedades.updateMany({
            where: { titulo },
            data: fields
        });
        updated += result.count;
        console.log(`${titulo}: ${result.count} actualizada(s)`);
    }
    console.log(`Total propiedades actualizadas: ${updated}`);
}

main()
    .catch((err) => {
        console.error('Error actualizando catálogo:', err);
        process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());
