# BFF Service — Indicadores Económicos de Chile (NestJS)

Servicio Backend for Frontend (BFF) desarrollado en **NestJS + TypeScript** que consume la API pública chilena [mindicador.cl](https://mindicador.cl/api), transforma los datos mediante DTOs separados y un Mapper dedicado, y entrega una respuesta resiliente con mecanismo de *fallback* en caso de indisponibilidad externa.

## Integrante
- **Nombre completo:** Amelia Michea Catalán
- **Rol USM:** 202103052-2
- **Correo:** amichea@usm.cl

## Requisitos Previos
- Node.js 18+ y npm

## Instalación y Ejecución
```bash
npm install
npm run start:dev