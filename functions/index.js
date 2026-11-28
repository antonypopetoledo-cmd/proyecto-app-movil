const { onSchedule } = require("firebase-functions/v2/scheduler");
const { defineSecret } = require("firebase-functions/params");
const logger = require("firebase-functions/logger");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const { getAuth } = require("firebase-admin/auth");

initializeApp();
const db = getFirestore();

const EMAILJS_PRIVATE_KEY = defineSecret("RhtYVqJ4YZF__x7lt8uko");

const EMAILJS = {
  serviceId: "service_ecypchi",
  templateRecordatorioId: "template_1g0x7qj",
  publicKey: "hbZJOaPQk7nVd99m2",
};

const ZONA = "America/Lima";
const DIA_MS = 24 * 60 * 60 * 1000;

const aMilisegundos = (fechaInicio) => {
  if (!fechaInicio) return NaN;
  if (typeof fechaInicio.toMillis === "function") return fechaInicio.toMillis();
  const texto = String(fechaInicio);
  const tieneZona = /(Z|[+-]\d{2}:?\d{2})$/.test(texto);
  return Date.parse(tieneZona ? texto : `${texto}-05:00`);
};

const diaEnLima = (ms) => {
  const [y, m, d] = new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(new Date(ms))
    .split("-")
    .map(Number);
  return Date.UTC(y, m - 1, d) / DIA_MS;
};

const formatearFechaLarga = (ms) =>
  new Intl.DateTimeFormat("es-PE", {
    timeZone: ZONA,
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(ms));

const enviarCorreo = async (parametros) => {
  const respuesta = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: EMAILJS.serviceId,
      template_id: EMAILJS.templateRecordatorioId,
      user_id: EMAILJS.publicKey,
      accessToken: EMAILJS_PRIVATE_KEY.value(),
      template_params: parametros,
    }),
  });
  if (!respuesta.ok) {
    throw new Error(`EmailJS ${respuesta.status}: ${await respuesta.text()}`);
  }
};

const AVISOS = {
  3: { campo: "recordatorio3dEnviado", texto: "Faltan 3 días para tu evento" },
  0: { campo: "recordatorio0dEnviado", texto: "¡Tu evento es hoy!" },
};

// Todos los días a las 8:00 a. m. (hora de Lima)
exports.enviarRecordatoriosEventos = onSchedule(
  {
    schedule: "0 8 * * *",
    timeZone: ZONA,
    region: "us-central1",
    secrets: [EMAILJS_PRIVATE_KEY],
    timeoutSeconds: 540,
  },
  async () => {
    const hoy = diaEnLima(Date.now());
    const eventos = await db.collection("eventos").get();
    let enviados = 0;
    let fallidos = 0;

    for (const eventoDoc of eventos.docs) {
      const evento = eventoDoc.data();
      const inicio = aMilisegundos(evento.fechaInicio);
      if (Number.isNaN(inicio)) continue;

      const faltan = diaEnLima(inicio) - hoy;
      const aviso = AVISOS[faltan];
      if (!aviso) continue; // solo 3 días antes o el mismo día

      const asistencias = await eventoDoc.ref.collection("asistencias").get();
      for (const asistenciaDoc of asistencias.docs) {
        const asistencia = asistenciaDoc.data();
        if (asistencia[aviso.campo]) continue; // ya enviado: evita duplicados

        try {
          const uid = asistenciaDoc.id;
          const usuario = await getAuth().getUser(uid);
          if (!usuario.email) continue;
          const perfil = (await db.doc(`usuarios/${uid}`).get()).data() || {};
          const nombre =
            [perfil.nombre, perfil.apellido].filter(Boolean).join(" ") || "asistente";

          await enviarCorreo({
            to_email: usuario.email,
            to_name: nombre,
            aviso_titulo: aviso.texto,
            evento_titulo: evento.titulo || "Evento",
            evento_fecha: formatearFechaLarga(inicio),
            evento_lugar: evento.lugar || "",
            app_name: "LimaGo",
          });

          await asistenciaDoc.ref.update({
            [aviso.campo]: true,
            [`${aviso.campo}En`]: new Date(),
          });
          enviados++;
        } catch (error) {
          fallidos++;
          logger.error("No se pudo enviar recordatorio", {
            eventoId: eventoDoc.id,
            uid: asistenciaDoc.id,
            error: error.message,
          });
        }
      }
    }
    logger.info("Recordatorios procesados", { enviados, fallidos });
  },
);