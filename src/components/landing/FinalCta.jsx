import Cuyi from '../brand/Cuyi'
import ButtonLink from '../projects/ButtonLink'
import { useInView } from '../../hooks/useInView'

// Cierre antes del pie: Cuyi celebra al llegar y dos caminos, publicar o crear perfil de estudiante.
export default function FinalCta() {
  const [ref, inView] = useInView({ threshold: 0.5 })
  return (
    <section className="mx-auto w-full max-w-[1200px] px-6 pb-20 lg:pb-[120px]">
      <div
        ref={ref}
        className="relative isolate grid items-center gap-8 overflow-hidden rounded-[28px] bg-night px-7 py-12 text-white sm:px-12 lg:grid-cols-[auto_1fr] lg:gap-14 lg:px-16 lg:py-16"
      >
        {/* Cuadrícula de píxeles de fondo, muy tenue */}
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(#d7f25c_1px,transparent_1px),linear-gradient(90deg,#d7f25c_1px,transparent_1px)] [background-size:28px_28px]"
        />
        <div className="cuyi-float grid h-[136px] w-[136px] place-items-center rounded-[26px] bg-lime">
          <Cuyi anim={inView ? 'celebra' : 'duerme'} px={6} />
        </div>
        <div>
          <h2 className="text-[34px] font-semibold leading-[1.04] tracking-[-0.04em] lg:text-[48px]">
            Tu próxima web empieza <em className="text-lime">con una conversación.</em>
          </h2>
          <p className="mt-4 max-w-[520px] text-base leading-relaxed text-[#c9c6be]">
            Cuéntale a Cuyi qué necesitas. Si eres estudiante, crea tu perfil y empieza a ganar con proyectos reales.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/register?rol=CLIENT" variant="lime">
              Publicar un proyecto
            </ButtonLink>
            <ButtonLink to="/register?rol=FREELANCER" variant="inverse">
              Soy estudiante
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
