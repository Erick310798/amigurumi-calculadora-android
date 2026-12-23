package com.example.calculadoraamigurumi

import android.content.Context
import android.graphics.Color
import android.os.Bundle
import android.print.PrintAttributes
import android.print.PrintManager
import android.view.View
import android.webkit.JavascriptInterface
import android.webkit.WebView
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat

class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContentView(R.layout.activity_main)

        // Deja espacio para la barra de estado, la de navegación y el teclado
        val raiz: View = findViewById(R.id.raiz)
        ViewCompat.setOnApplyWindowInsetsListener(raiz) { vista, insets ->
            val margen = insets.getInsets(
                WindowInsetsCompat.Type.systemBars() or
                    WindowInsetsCompat.Type.displayCutout() or
                    WindowInsetsCompat.Type.ime()
            )
            vista.setPadding(margen.left, margen.top, margen.right, margen.bottom)
            WindowInsetsCompat.CONSUMED
        }

        val myWebView: WebView = findViewById(R.id.miWebView)
        // Evita un destello blanco al abrir la app en modo oscuro
        myWebView.setBackgroundColor(Color.TRANSPARENT)
        myWebView.settings.javaScriptEnabled = true
        myWebView.settings.domStorageEnabled = true

        // Este es el puente que conecta tu botón web con Android
        myWebView.addJavascriptInterface(WebAppInterface(this, myWebView), "AndroidApp")

        myWebView.loadUrl("file:///android_asset/index.html")
    }
}

// Esta clase es la que genera el PDF cuando tocas el botón de "Guardar"
class WebAppInterface(private val mContext: Context, private val webView: WebView) {
    @JavascriptInterface
    fun generarPDF() {
        (mContext as MainActivity).runOnUiThread {
            val printManager = mContext.getSystemService(Context.PRINT_SERVICE) as PrintManager
            val printAdapter = webView.createPrintDocumentAdapter("Cotizacion_Amigurumi")
            val jobName = "Cotizacion Amigurumi"

            // Abre la pantalla nativa de Android para guardar como PDF o imprimir
            printManager.print(jobName, printAdapter, PrintAttributes.Builder().build())
        }
    }
}