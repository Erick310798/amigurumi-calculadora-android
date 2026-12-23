<div align="center">

<img src="app/src/main/assets/Logo.jpg" alt="Logo de Ganchillo Estelar" width="150">

# Calculadora de Amigurumi

**Ponle precio justo a cada amigurumi** 🧶

App para Android que calcula el precio de venta de tus tejidos a partir de los materiales, las horas de trabajo y tu ganancia.

![Android 7.0+](https://img.shields.io/badge/Android-7.0%2B-3DDC84?logo=android&logoColor=white)
![Kotlin](https://img.shields.io/badge/Kotlin-7F52FF?logo=kotlin&logoColor=white)
![Versión 1.6](https://img.shields.io/badge/versi%C3%B3n-1.6-FF8FB1)

[**Probar en la web**](https://erick310798.github.io/amigurumi-calculadora/) · [**Descargar la APK**](https://erick310798.github.io/amigurumi-calculadora/#descarga)

</div>

## Capturas

<div align="center">

| Inicio | Calculadora | Resultado | Moneda |
|:---:|:---:|:---:|:---:|
| <img src="docs/capturas/inicio.png" alt="Pantalla de inicio" width="200"> | <img src="docs/capturas/calculadora.png" alt="Formulario con mano de obra y materiales" width="200"> | <img src="docs/capturas/resultado.png" alt="Precio sugerido y desglose de costos" width="200"> | <img src="docs/capturas/moneda.png" alt="Selección de moneda" width="200"> |

### Modo oscuro

| Inicio | Calculadora | Resultado |
|:---:|:---:|:---:|
| <img src="docs/capturas/inicio-oscuro.png" alt="Pantalla de inicio en modo oscuro" width="200"> | <img src="docs/capturas/calculadora-oscuro.png" alt="Formulario en modo oscuro" width="200"> | <img src="docs/capturas/resultado-oscuro.png" alt="Resultado en modo oscuro" width="200"> |

</div>

## Funciones

- 🧵 **Materiales:** agrega hilo, ojitos, relleno, empaque u otros insumos con su costo y cantidad.
- ⏰ **Mano de obra:** suma tus horas de tejido según tu tarifa.
- 📊 **Desglose:** mira cuánto pesa cada costo en el precio final.
- 💰 **Ganancia a tu medida:** ajusta los gastos indirectos y el margen; la app los recuerda.
- 🌎 **Varias monedas:** dólar, peso mexicano, euro, sol, quetzal, lempira y boliviano.
- 📄 **Cotización en PDF:** guárdala o imprímela desde el celular.
- 🌙 **Modo oscuro:** sigue el tema de tu teléfono.
- 📴 **Sin internet:** todo funciona dentro del celular.

## Cómo se calcula el precio

```text
Costo directo      = materiales + (horas × tarifa)
Gastos indirectos  = costo directo × % CIF
Ganancia           = (costo directo + gastos indirectos) × % margen
Precio sugerido    = costo directo + gastos indirectos + ganancia
```

**Ejemplo de las capturas:** $9.50 de materiales y 6 horas a $4, con 10 % de gastos indirectos y 30 % de margen, dan un precio sugerido de **$47.91**.

## Compilar el proyecto

1. Clona el repositorio y ábrelo en Android Studio.
2. Espera a que Gradle termine de sincronizar.
3. Presiona **Run** o, desde la terminal en Windows, ejecuta:

```powershell
.\gradlew.bat assembleDebug
```

La APK de prueba queda en `app/build/outputs/apk/debug/`.

## Tecnologías

- **Kotlin** y `WebView` para la app de Android
- **HTML, CSS y JavaScript** para la interfaz, en `app/src/main/assets/`
- **Servicio de impresión de Android** para generar el PDF

<div align="center">

---

Hecho a mano, con cariño 💗

</div>
