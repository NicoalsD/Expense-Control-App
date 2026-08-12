# Web App de Seguimiento de Gastos Personales

## 1. Descripción del proyecto

Aplicación web de una sola página (SPA) para registrar y consultar ingresos y gastos personales.

La aplicación funcionará completamente en el navegador. No tendrá servidor, inicio de sesión ni base de datos externa. Los datos se guardarán en el `LocalStorage` del navegador para que sean privados y permanezcan disponibles después de recargar la página.

El proyecto tiene un objetivo educativo: practicar HTML semántico, CSS, JavaScript, manipulación del DOM, eventos, estructuras de datos y persistencia local.

## 2. Objetivo

Permitir que una persona pueda:

- Registrar dinero que ingresa o sale de una cuenta.
- Consultar el historial de sus transacciones.
- Ver un resumen actualizado de sus ingresos, gastos y balance.
- Filtrar las transacciones para encontrar información con facilidad.
- Mantener sus datos guardados en el navegador.

## 3. Alcance del MVP

### Incluido

- Una SPA sin navegación entre páginas.
- Una cuenta disponible para la primera versión.
- Registro de ingresos y gastos.
- Listado y eliminación de transacciones.
- Resumen de ingresos, gastos y balance.
- Filtros por tipo y categoría.
- Persistencia con `LocalStorage`.
- Interfaz responsive para computadora y móvil.
- HTML, CSS y JavaScript vanilla.

### No incluido por ahora

- Registro o inicio de sesión de usuarios.
- Backend o API.
- Sincronización entre dispositivos.
- Gráficos.
- Exportación de datos.
- Edición de una transacción existente.
- Múltiples cuentas completamente implementadas.

> Aunque el MVP tendrá una sola cuenta, las transacciones deben guardar el identificador de la cuenta. Esto permitirá agregar múltiples cuentas más adelante sin tener que cambiar completamente el modelo de datos.

## 4. Requerimientos funcionales

### RF-01. Mostrar la aplicación

Al abrir la aplicación, el usuario debe ver en una sola pantalla:

- El nombre de la aplicación.
- El resumen financiero.
- El formulario para crear una transacción.
- Los filtros.
- El historial de transacciones.

### RF-02. Gestionar la cuenta

La aplicación debe contar inicialmente con una cuenta.

La cuenta debe tener, como mínimo:

- `id`.
- Nombre.
- Tipo de cuenta, por ejemplo: efectivo, banco o tarjeta.
- Balance inicial.

En el futuro, el sistema podrá permitir crear, consultar y seleccionar varias cuentas.

### RF-03. Crear una transacción

El usuario debe poder registrar una transacción desde un formulario.

Cada transacción debe contener:

- `id` único.
- Tipo: `Ingreso` o `Gasto`.
- Nombre o título.
- Descripción.
- Categoría.
- Monto.
- Fecha.
- Identificador de la cuenta relacionada.

Al enviar el formulario, la transacción debe:

1. Validarse.
2. Guardarse en el estado de la aplicación.
3. Aparecer en el historial sin recargar la página.
4. Actualizar el resumen financiero.
5. Guardarse en `LocalStorage`.
6. Limpiar el formulario o dejarlo listo para un nuevo registro.

### RF-04. Validar una transacción

El sistema no debe permitir guardar una transacción si:

- El tipo no fue seleccionado.
- El nombre está vacío.
- La categoría está vacía.
- El monto no es un número.
- El monto es menor o igual que cero.
- La fecha no fue seleccionada.
- No existe una cuenta seleccionada.

Los mensajes de validación deben mostrarse cerca del campo correspondiente y ser comprensibles.

### RF-05. Consultar transacciones

El usuario debe poder ver todas las transacciones guardadas en una lista.

Cada elemento de la lista debe mostrar, como mínimo:

- Nombre.
- Tipo.
- Categoría.
- Descripción.
- Monto.
- Fecha.
- Cuenta.
- Acción para eliminar.

Las transacciones deben mostrarse ordenadas de la más reciente a la más antigua.

Si no existen transacciones, la aplicación debe mostrar un mensaje indicando que todavía no hay movimientos registrados.

### RF-06. Eliminar una transacción

El usuario debe poder eliminar una transacción desde el historial.

Antes de eliminarla, la aplicación debe solicitar confirmación para evitar borrados accidentales.

Después de eliminarla, el sistema debe:

- Quitarla de la lista.
- Recalcular el resumen.
- Actualizar el balance de la cuenta.
- Guardar el nuevo estado en `LocalStorage`.

### RF-07. Calcular el resumen financiero

La aplicación debe mostrar y actualizar automáticamente:

- **Ingresos totales:** suma de los montos de las transacciones de tipo `Ingreso`.
- **Gastos totales:** suma de los montos de las transacciones de tipo `Gasto`.
- **Balance general:** ingresos totales menos gastos totales.

El resumen debe actualizarse inmediatamente al crear o eliminar una transacción, sin recargar la página.

### RF-08. Calcular el balance de la cuenta

El balance de una cuenta debe calcularse con la siguiente fórmula:

```text
Balance actual = Balance inicial + Ingresos - Gastos
```

En el MVP, el resumen debe corresponder a la única cuenta disponible.

### RF-09. Filtrar transacciones

El usuario debe poder filtrar el historial por:

- Tipo: todas, ingresos o gastos.
- Categoría.
- Cuenta, cuando existan varias cuentas.

Los filtros deben aplicarse sin recargar la página.

Debe existir una opción para limpiar los filtros y volver a mostrar todas las transacciones.

Los filtros solo deben cambiar la información visible. No deben eliminar ni modificar datos guardados.

### RF-10. Guardar datos localmente

La aplicación debe guardar automáticamente en `LocalStorage`:

- Las cuentas.
- Las transacciones.

El guardado debe ocurrir después de crear o eliminar datos.

Al cargar la aplicación, el sistema debe recuperar los datos guardados y mostrarlos en pantalla.

Si no existen datos guardados, la aplicación debe iniciar con una cuenta predeterminada y una lista de transacciones vacía.

Si los datos de `LocalStorage` están dañados o no tienen el formato esperado, la aplicación debe evitar romperse y mostrar un estado inicial vacío o un mensaje de error comprensible.

## 5. Reglas de negocio

- Un ingreso aumenta el balance.
- Un gasto disminuye el balance.
- Los montos deben ser positivos; el tipo de transacción determina si suman o restan.
- Una transacción pertenece a una sola cuenta.
- El `id` de cada cuenta y transacción debe ser único.
- El balance no se debe escribir manualmente en cada transacción; debe calcularse a partir del balance inicial y sus movimientos.
- El balance puede ser negativo. La aplicación debe mostrarlo claramente, sin bloquear el registro de un gasto.
- Eliminar una transacción debe afectar nuevamente todos los cálculos.
- Los filtros no deben modificar el estado original de las transacciones.

## 6. Modelo de datos inicial

Ejemplo de una cuenta:

```js
{
  id: "account-1",
  name: "Cuenta principal",
  type: "banco",
  initialBalance: 1000
}
```

Ejemplo de una transacción:

```js
{
  id: "transaction-1",
  accountId: "account-1",
  type: "expense",
  name: "Compra de supermercado",
  description: "Compras de la semana",
  category: "Alimentación",
  amount: 75.50,
  date: "2026-08-12"
}
```

Los nombres exactos de las propiedades pueden cambiar durante la implementación, pero la información requerida debe mantenerse.

## 7. Interfaz y experiencia de usuario

La pantalla principal debe incluir estas secciones:

1. **Encabezado:** nombre y breve descripción de la aplicación.
2. **Resumen:** tarjetas o bloques para ingresos, gastos y balance.
3. **Formulario:** campos para crear un ingreso o gasto.
4. **Filtros:** controles para tipo, categoría y cuenta.
5. **Historial:** lista de transacciones y acción para eliminar.

La interfaz debe:

- Usar HTML semántico.
- Diferenciar visualmente ingresos y gastos.
- Indicar claramente los errores de validación.
- Mostrar estados vacíos, como una lista sin transacciones.
- Funcionar con teclado y tener etiquetas asociadas a los campos.
- Adaptarse a pantallas pequeñas sin perder información.
- No incluir gráficos en esta versión.

## 8. Requerimientos no funcionales

### RNF-01. Tecnologías

El proyecto debe desarrollarse únicamente con:

- HTML5.
- CSS3.
- JavaScript vanilla.

No se deben utilizar frameworks ni librerías externas en el MVP.

### RNF-02. Ejecución

La aplicación debe ejecutarse en un navegador moderno y funcionar sin conexión después de cargar sus archivos.

### RNF-03. Privacidad

Los datos financieros no deben enviarse a un servidor. Deben permanecer en el navegador del usuario.

### RNF-04. Rendimiento

Las operaciones de crear, eliminar, filtrar y recalcular deben sentirse inmediatas para una cantidad normal de transacciones personales.

### RNF-05. Mantenibilidad

El código debe separarse, como mínimo, en:

- Estructura HTML.
- Estilos CSS.
- Lógica JavaScript.

Las funciones JavaScript deben tener responsabilidades claras, por ejemplo: cargar datos, guardar datos, calcular resumen, renderizar transacciones y aplicar filtros.

## 9. Criterios de aceptación del MVP

- Al abrir la aplicación se muestra una cuenta predeterminada.
- El usuario puede crear un ingreso válido y verlo en el historial.
- El usuario puede crear un gasto válido y verlo en el historial.
- El sistema rechaza formularios incompletos o con montos inválidos.
- El resumen cambia inmediatamente después de crear una transacción.
- El usuario puede eliminar una transacción y confirmar el borrado.
- El resumen y el balance cambian después de eliminar una transacción.
- El usuario puede filtrar por ingreso, gasto y categoría.
- El usuario puede limpiar los filtros.
- Al recargar la página, las cuentas y transacciones continúan disponibles.
- La aplicación funciona sin backend, frameworks, librerías externas ni gráficos.
- La interfaz puede utilizarse en una pantalla móvil y en una pantalla de escritorio.

## 10. Orden recomendado de desarrollo

1. Crear la estructura semántica de la página.
2. Diseñar el formulario, el resumen y el historial con CSS.
3. Definir el estado inicial de cuentas y transacciones en JavaScript.
4. Implementar la creación y validación de transacciones.
5. Renderizar el historial dinámicamente.
6. Implementar los cálculos de ingresos, gastos y balance.
7. Implementar la eliminación con confirmación.
8. Implementar los filtros.
9. Agregar la persistencia con `LocalStorage`.
10. Probar estados vacíos, errores, recarga y diseño responsive.

## 11. Evolución futura

Estas funciones pueden agregarse después de completar y probar el MVP:

- Crear y administrar múltiples cuentas.
- Editar transacciones.
- Buscar por nombre o descripción.
- Exportar e importar datos.
- Agregar gráficos y reportes.
- Definir categorías personalizadas.
- Añadir presupuestos y límites de gasto.
- Implementar una copia de seguridad local.
