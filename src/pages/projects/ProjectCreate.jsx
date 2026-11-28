import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import FormHeading from '../../components/projects/FormHeading'
import ProjectAssistant from '../../components/projects/ProjectAssistant'
import ProjectForm from '../../components/projects/ProjectForm'
import Breadcrumbs from '../../components/ui/Breadcrumbs'
import { useProjectActions } from '../../hooks/useProjectActions'
import { useToast } from '../../hooks/useToast'
import { assetService } from '../../services/assetService'

// Publicar proyecto. Por defecto el cliente conversa con el asistente IA, que arma el proyecto;
// después lo revisa en el formulario ya lleno. También puede llenarlo a mano desde el inicio.
export default function ProjectCreate() {
  const navigate = useNavigate()
  const toast = useToast()
  const actions = useProjectActions()
  // assistant: conversando · form: formulario (vacío o con el borrador del asistente)
  const [mode, setMode] = useState('assistant')
  const [draft, setDraft] = useState(null)
  // Logo, fotos y PDF que el cliente adjunta en el chat o en el formulario (la misma lista en los dos)
  const [assets, setAssets] = useState([])
  // Volver a contratar: ?invitar=ID&nombre=Nombre (el estudiante tiene 48 horas solo para él)
  const [params] = useSearchParams()
  const invitedId = Number(params.get('invitar')) || null
  const invitedName = params.get('nombre') || 'el estudiante'
  const invitedFirst = invitedName.split(' ')[0]

  const handleSubmit = async (project) => {
    try {
      const created = await actions.create(invitedId ? { ...project, invitedFreelancerUserId: invitedId } : project)
      if (assets.length > 0) {
        try {
          await assetService.attach(created.id, assets.map((asset) => asset.id))
        } catch {
          toast.error('Publicaste tu proyecto, pero no pudimos adjuntar tus archivos. Vuelve a subirlos desde el proyecto.')
        }
      }
      toast.success(
        invitedId
          ? `Publicaste tu proyecto e invitaste a ${invitedFirst}: tiene 48 horas para postular.`
          : 'Publicaste tu proyecto. Te avisaremos cuando llegue la primera propuesta.',
      )
      navigate(`/projects/${created.id}`, { replace: true })
    } catch {
      // El mensaje ya queda en actions.error
    }
  }

  const goToForm = (fromAssistant) => {
    setDraft(fromAssistant ?? null)
    setMode('form')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="mx-auto w-full max-w-[1248px] px-4 pb-20 pt-[45px] md:px-6 md:pb-[120px] md:pt-[70px]">
      <Breadcrumbs items={[{ label: 'Mis proyectos', to: '/my-projects' }, { label: 'Publicar proyecto' }]} />
      <FormHeading kicker="NUEVO PROYECTO" title="Cuéntanos qué necesitas" emphasis="resolver." />
      {invitedId && (
        <p role="status" className="mb-6 rounded-xl border border-escrow/40 bg-escrow-light px-4 py-3 text-sm leading-relaxed text-escrow">
          <strong className="font-semibold">🔁 Volver a contratar a {invitedName}.</strong> Al publicar, {invitedFirst} recibe la
          invitación y por 48 horas el proyecto es solo para {invitedFirst}. Si no postula a tiempo, se abre para todos.
        </p>
      )}
      {mode === 'assistant' ? (
        <ProjectAssistant onContinue={goToForm} onManual={() => goToForm(null)} assets={assets} onAssetsChange={setAssets} />
      ) : (
        <ProjectForm
          key={draft ? 'draft' : 'manual'}
          draft={draft}
          saving={actions.saving}
          serverError={actions.error}
          onSubmit={handleSubmit}
          assets={assets}
          onAssetsChange={setAssets}
          onCancel={() => (draft ? setMode('assistant') : navigate(-1))}
        />
      )}
    </main>
  )
}
