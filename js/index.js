
const FINGERPRINT_KEY = 'fp_visitor_id';
const FINGERPRINT_REQUEST = 'fp_request_id';
const FINGERPRINT_EXPIRATION_KEY = 'fp_expiration';
const FINGERPRINT_EXPIRATION_DAYS = 60;
const FINGERPRINT_TOKEN = 'Pun3IZjTHrTEaCPIOOck';
const FechaIncio= '2025-08-20T00:00:00Z';

const isExpired = () => {
    const exp = localStorage.getItem(FINGERPRINT_EXPIRATION_KEY);
    if (!exp) return true;
    return new Date().getTime() > parseInt(exp, 10);
};

const removeLocalStorage = () => {
    const expirationMs = parseInt(localStorage.getItem(FINGERPRINT_EXPIRATION_KEY), 10);
    const fingerprintDuration = FINGERPRINT_EXPIRATION_DAYS * 24 * 60 * 60 * 1000;
    let startDate;
    if (!isNaN(expirationMs)) {
        startDate = new Date(expirationMs - fingerprintDuration);
        console.log('Fingerprint generado el:', startDate.toLocaleString());
    }
    if (startDate && startDate < new Date(FechaIncio)) {
        console.log('Limpiando localStorage debido a la fecha de inicio:', FechaIncio);
        localStorage.clear();
    }
}

const getFingerprintId = async () => {
    removeLocalStorage();
    const cachedId = localStorage.getItem(FINGERPRINT_KEY);
    const cachedRequest = localStorage.getItem(FINGERPRINT_REQUEST);
    if (cachedId && !isExpired()) {
        return { visitorId: cachedId, request: cachedRequest, fromCache: true };
    }
    try {
        const FingerprintJS = await import(`https://fpjscdn.net/v3/${FINGERPRINT_TOKEN}`);
        const fp = await FingerprintJS.load({ apiKey: FINGERPRINT_TOKEN });
        const result = await fp.get();
        console.info(result);
        const expiresIn = new Date().getTime() + FINGERPRINT_EXPIRATION_DAYS * 24 * 60 * 60 * 1000;
        localStorage.setItem(FINGERPRINT_KEY, result.visitorId);
        localStorage.setItem(FINGERPRINT_REQUEST, result.requestId);
        localStorage.setItem(FINGERPRINT_EXPIRATION_KEY, expiresIn.toString());

        return { visitorId: result.visitorId, request: result.requestId, fromCache: false };

    } catch (e) {
        console.error('FingerprintJS Pro error:', e);
        return null;
    }
};

const getFingerprintData = async () => {
    let data = await getFingerprintId();
    if (data) {
        console.log('Visitor ID:', data.visitorId);
        console.log('Request completo:', data.request);
        console.log('¿Desde caché?:', data.fromCache);
        return { Id: data.visitorId, request: data.request, cache: data.fromCache };
    }
    return null;
};

const consultarEventoFingerprint = async (requestId) => {
    const response = await fetch('Index', {
        method: 'get',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ requestId: requestId })
    });

    if (response.ok) {
        const data = await response.json();
        mostrarDatosEnTabla(data);
    } else {
        console.error('Error al consultar el evento de Fingerprint');
    }
};

function mostrarDatosEnTabla(data) {
    const contenedor = document.getElementById('fp-evento');
    contenedor.innerHTML = `
        <table class="table table-bordered table-striped">
            <tbody>
                ${Object.entries(data).map(([clave, valor]) =>
        `<tr><td><strong>${clave}</strong></td><td>${typeof valor === 'object' ? JSON.stringify(valor) : valor}</td></tr>`).join('')}
            </tbody>
        </table>`;
}
// Función para inicializar el chatbot cuando esté listo
function initializeChatbot() {
    // Verificar si WebChat está disponible
    if (typeof window.WebChat === 'undefined') {
        console.log('WebChat no está disponible aún, reintentando...');
        setTimeout(initializeChatbot, 200);
        return;
    }
    
    // Retrasar la inicialización para no bloquear el renderizado
    setTimeout(() => {
        initChatbotCore();
    }, 1000);
}

// Función principal del chatbot
function initChatbotCore() {
    fetch('https://api.ipify.org?format=json')
        .then(response => response.json())
        .then(async data => {
            const id_ctx = window.location.href;
            var ip = data.ip;
            const dataFingerPrint = await getFingerprintData();
            const activity_data = {
                "current_channel": "EmbedBot",
                "dt": id_ctx,
                "ip": ip,
                "visitorId": dataFingerPrint?.Id || "",
                "requestId": dataFingerPrint?.request || "",
            };

            var styleSet = window.WebChat.createStyleSet({
                fontSizeSmall: '70%',
                avatarSize: 40,
                bubbleBackground: 'rgba(33, 46, 91, .1)',
                bubbleBorderColor: 'rgba(33, 46, 91, 1)',
                bubbleBorderStyle: 'solid',
                bubbleBorderWidth: 1,
                bubbleFromUserBackground: 'rgba(30, 167, 221, .1)',
                bubbleFromUserBorderColor: 'rgba(30, 167, 221, 1)',
                bubbleFromUserBorderStyle: 'solid',
                bubbleFromUserBorderWidth: 1,
                botAvatarBackgroundColor: 'transparent',
                userAvatarBackgroundColor: 'rgba(30, 167, 221, .5)',
                bubbleBorderRadius: '0 10px 10px 10px',
                bubbleFromUserBorderRadius: '10px 0 10px 10px',
                bubbleTextColor: 'rgba(36, 38, 39, 1)',
                bubbleFromUserTextColor: 'rgba(36, 38, 39, 1)',
                accent: 'rgba(30, 167, 221, 1)',
                suggestedActionBorderColor: 'rgba(30, 167, 221, 1)',
                suggestedActionBackgroundColor: 'transparent',
                suggestedActionTextColor: 'rgba(30, 167, 221, 1)',
                suggestedActionBorderRadius: 10
            });

            var avatarOptions = {
                botAvatarInitials: 'SARA',
                botAvatarImage: 'https://www.iess.gob.ec/aplicaciones/chatbot/img/sara.png',
                userAvatarInitials: 'Yo',
                hideUploadButton: true
            };

            const max_element_in_convarsation = 130;
            var elements = [];

            Array.prototype.remove = function () {
                this.splice(0, (elements.length - max_element_in_convarsation));
            };

            const cardActionMiddleware = ({ dispatch }) => next => action => {
                const { cardAction: { type, value, displayText } } = action;

                for (let i = 0; i < document.getElementsByTagName("article").length; i++) {
                    if (!elements.includes(document.getElementsByTagName("article")[i])) {
                        elements.push(document.getElementsByTagName("article")[i]);
                    }
                }

                if (elements.length > max_element_in_convarsation) {
                    for (let i = 0; i < (elements.length - max_element_in_convarsation); i++) {
                        elements[i].remove();
                    }
                    elements.remove();
                }

                if (type === 'imBack' && displayText != null && displayText.startsWith('http') && value != "Sí") {
                    window.open(displayText, '', 'width=800,height=600,toolbar=yes');
                }
                if (type === 'imBack' && displayText === window.location.href && value == "Sí") {
                    console.log("Salvar link: " + displayText);
                }
                return next(action);
            }

            var d1 = window.WebChat.createDirectLine({ token: 'cexLNSJ8Gfs.Cq9PpRjCbkDFZ2R-a8TV5RbpHqYXsB4egOlzN-g3hQM' });
            window.WebChat.renderWebChat(
                {
                    cardActionMiddleware,
                    directLine: {
                        ...d1,
                        postActivity: activity => d1.postActivity({
                            ...activity,
                            channelData: {
                                ...activity.channelData,
                                ...activity_data
                            }
                        })
                    },
                    styleSet,
                    styleOptions: avatarOptions
                },
                document.getElementById('chatBot')
            );
            d1.postActivity({
                from: { id: 'user-id', name: 'welcomeMessage' },
                type: 'event',
                name: 'welcomeMessage',
                value: null
            }).subscribe(
                id => console.log('Mensaje de bienvenida enviado.'),
                error => console.error('Error al enviar el mensaje de bienvenida:', error)
            );
            var chatbot_button = document.querySelector("#chatbot_button");
            var chatbot_chat = document.querySelector("#chatbot_chat");
            var chatbot_close = document.querySelector("#chatbot_close");
            var chatbot_bubble = document.querySelector("#chatbot_bubble");

            chatbot_button.addEventListener("click", function () {
                chatbot_chat.classList.add("chat_open");
                chatbot_button.style.visibility = "hidden";
                chatbot_bubble.style.visibility = "hidden";
            });

            chatbot_close.addEventListener("click", function () {
                chatbot_chat.classList.remove("chat_open");
                chatbot_button.style.visibility = "visible";
                chatbot_bubble.style.visibility = "visible";
            });
        });
}

// Inicializar cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", initializeChatbot);
