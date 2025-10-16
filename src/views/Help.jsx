import { Link } from "react-router-dom"
import "../styles/help.css"

const Help = () => {
  return (
    <main>
      <h1>Página de Ayuda- Documentación del Chat</h1>
      <h2>Funcionamiento general del chat
      </h2>
      <p>Esta aplicación es un clon básico de WhatsApp que permite a los usuarios enviar y recibir mensajes en tiempo real.
        Cada chat representa una conversación con un contacto, y dentro de cada uno se visualizan los mensajes enviados y recibidos.
        Seleccionar un contacto desde la lista lateral.

        Escribir un mensaje en el campo de texto ubicado en la parte inferior.

        Enviar el mensaje, que se mostrará automáticamente en la conversación.

        Los mensajes pueden persistir a través de una base de datos.

      </p>
      <h2>Tecnologías utilizadas</h2>
      <p>
        El proyecto fue desarrollado utilizando las siguientes tecnologías:
      </p>
      <ul>
        <li>
          React: biblioteca principal para construir la interfaz de usuario.
        </li>
        <li>React Router: para gestionar la navegación entre páginas, como la ruta /help.
        </li>
        <li>
          CSS: para los estilos y el diseño responsive.
        </li>
        <li>
          Vite / Create React App: para inicializar y servir el proyecto.
        </li>
      </ul>

      <h2>Posibles mejoras futuras</h2>
      <ul>
        <li>Chats grupales y llamadas de voz o video.</li>
        <li>Popup de notificaciones en tiempo real.</li>
        <li>Indicadores de mensaje leído y escritura en tiempo real.</li>
        <li>Libreria de iconos</li>
        <li>Soporte para archivos multimedia (fotos, audios, documentos).</li>
      </ul>
      <p className="text-info">Ir a <Link to="/chat">Chat</Link></p>
    </main>
  )
}

export default Help