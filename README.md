# Appointment Service

## Descripción

Este proyecto implementa un **backend para gestionar citas médicas** utilizando **AWS Lambda**, **DynamoDB**, **SNS**, **SQS**, y **Serverless Framework**. El servicio permite agendar citas, listarlas y realizar operaciones de estado como "pendiente" y "completada". La aplicación está configurada para correr en **LocalStack**, simulando los servicios de AWS en un entorno local.

## Requisitos

Antes de comenzar, asegúrate de tener instaladas las siguientes herramientas:

- **Node.js** (versión 20 o superior)
- **Docker** (para correr LocalStack)
- **AWS CLI** (para interactuar con LocalStack)
- **Serverless Framework** (para desplegar y ejecutar funciones Lambda)

## Instalación

Sigue estos pasos para configurar y levantar el proyecto en tu máquina local:

1. **Clona el repositorio**:

   git clone git@github.com:AbelJohn2020/sofftek.git


2. **Instala las dependencias**:

    npm install

3. **Levanta LocalStack y MySQL con Docker**:

    docker compose up -d

4. **Levanta el servidor en local**:

    npm run dev