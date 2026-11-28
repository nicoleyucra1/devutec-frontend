import PropTypes from 'prop-types'

// Formas de los datos que vienen del backend y que varios componentes reciben como props.
// Sirven para PropTypes: si un componente recibe algo con otra forma, React avisa en la consola (solo en desarrollo).
// Solo se listan los campos que usan los componentes; el backend puede mandar más.

export const idType = PropTypes.oneOfType([PropTypes.number, PropTypes.string])

export const skillShape = PropTypes.shape({
  id: idType.isRequired,
  name: PropTypes.string.isRequired,
})

export const projectShape = PropTypes.shape({
  id: idType.isRequired,
  // El cliente pidió métricas DEVUTEC (el estudiante lo ve antes de postular)
  metricsRequested: PropTypes.bool,
  invitationStatus: PropTypes.string,
  invitedFreelancerUserId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  invitedFreelancerName: PropTypes.string,
  inviteExpiresAt: PropTypes.string,
  title: PropTypes.string,
  description: PropTypes.string,
  status: PropTypes.string,
  budget: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  deadline: PropTypes.string,
  location: PropTypes.string,
  clientId: idType,
  clientName: PropTypes.string,
  clientSince: PropTypes.string,
  // Redes del negocio del cliente; cada una es un link completo o null
  clientLinks: PropTypes.shape({
    instagram: PropTypes.string,
    facebook: PropTypes.string,
    tiktok: PropTypes.string,
    sitioWeb: PropTypes.string,
  }),
  createdAt: PropTypes.string,
  skills: PropTypes.arrayOf(skillShape),
})

export const contractShape = PropTypes.shape({
  id: idType.isRequired,
  // Link al trabajo entregado y nota del freelancer (null mientras no entregue)
  deliveryUrl: PropTypes.string,
  deliveryNote: PropTypes.string,
  projectTitle: PropTypes.string,
  status: PropTypes.string,
  amount: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  startedAt: PropTypes.string,
  deliveredAt: PropTypes.string,
  deadline: PropTypes.string,
  clientName: PropTypes.string,
  freelancerName: PropTypes.string,
  // true cuando el cliente ya pagó con tarjeta (el pago está en garantía)
  paidWithCard: PropTypes.bool,
  // Pago 2: fecha límite y, si el contrato se cerró por no pagarlo, el motivo (PAGO_2_NO_REALIZADO) y cuándo
  secondPaymentDueAt: PropTypes.string,
  closedReason: PropTypes.string,
  closedAt: PropTypes.string,
})

export const userShape = PropTypes.shape({
  id: idType,
  nombre: PropTypes.string,
  email: PropTypes.string,
  rol: PropTypes.oneOf(['CLIENT', 'FREELANCER', 'ADMIN']),
})

export const freelancerProfileShape = PropTypes.shape({
  userId: idType,
  nombre: PropTypes.string,
  universidad: PropTypes.string,
  ciclo: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  egresado: PropTypes.bool,
  tarifaHora: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  calificacionPromedio: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  githubUsername: PropTypes.string,
  portafolioUrl: PropTypes.string,
  avatarUrl: PropTypes.string,
  presentacion: PropTypes.string,
  universityEmail: PropTypes.bool,
  carnetVerified: PropTypes.bool,
})

// Una postulación con lo que agrega useApplicants: el perfil del freelancer y cuántas reseñas tiene
export const applicationShape = PropTypes.shape({
  stagePercents: PropTypes.arrayOf(PropTypes.number),
  id: idType.isRequired,
  freelancerName: PropTypes.string,
  freelancerUserId: idType,
  message: PropTypes.string,
  proposedPrice: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  proposedDeadline: PropTypes.string,
  projectBudget: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  projectDeadline: PropTypes.string,
  status: PropTypes.oneOf(['PENDING', 'ACCEPTED', 'REJECTED']),
  createdAt: PropTypes.string,
  profile: freelancerProfileShape,
  reviewCount: PropTypes.number,
})

// Un link de react-router: un texto ('/projects') o un objeto ({ pathname, search })
export const linkTo = PropTypes.oneOfType([PropTypes.string, PropTypes.object])

// Archivo del negocio que sube el cliente (logo, foto o PDF), ya revisado por el backend
export const assetShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  kind: PropTypes.oneOf(['IMAGE', 'PDF']).isRequired,
  fileName: PropTypes.string.isRequired,
  contentType: PropTypes.string,
  sizeBytes: PropTypes.number,
  pages: PropTypes.number,
  summary: PropTypes.string,
})
