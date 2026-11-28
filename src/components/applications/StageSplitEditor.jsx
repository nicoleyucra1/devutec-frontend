import PropTypes from 'prop-types'
import { useState } from 'react'
import { MIN_STAGE, PART_TOTALS, STAGE_NAMES } from './stageSplit'

// El estudiante reparte el pago entre las etapas. Al cambiar una etapa, la otra de la misma parte se ajusta
// sola para que cada parte del pago siga sumando lo mismo (40 % y 50 %, más la bolsa de 10 %).
// Mientras escribe se guarda el texto tal cual (para poder escribir "15"); se corrige al salir del campo o con
// las flechitas.
export default function StageSplitEditor({ value, onChange, idPrefix }) {
  // Lo que está escribiendo en una etapa: { index, text } o null
  const [draft, setDraft] = useState(null)

  const change = (index, raw) => {
    const part = index < 2 ? 0 : 1
    const total = PART_TOTALS[part]
    const number = Math.max(MIN_STAGE, Math.min(total - MIN_STAGE, Math.round(Number(raw) || 0)))
    const next = [...value]
    next[index] = number
    next[index % 2 === 0 ? index + 1 : index - 1] = total - number
    onChange(next)
  }

  return (
    <div className="grid gap-3">
      {[0, 1].map((part) => (
        <fieldset key={part} className="rounded-[10px] border border-line p-3">
          <legend className="px-1 text-[11px] font-semibold text-muted">
            {part === 0 ? 'Pago 1 (40 % + 10 % de bolsa)' : 'Pago 2 (50 %)'}
          </legend>
          <div className="grid grid-cols-2 gap-2">
            {[part * 2, part * 2 + 1].map((index) => (
              <label key={index} htmlFor={`${idPrefix}-stage-${index}`} className="flex min-w-0 flex-col gap-1 text-[11px]">
                <span className="truncate">{STAGE_NAMES[index]}</span>
                <span className="flex items-center rounded-[8px] border border-gray-300 bg-surface pr-2 focus-within:border-ink">
                  <input
                    id={`${idPrefix}-stage-${index}`}
                    type="number"
                    inputMode="numeric"
                    min={MIN_STAGE}
                    max={PART_TOTALS[part] - MIN_STAGE}
                    step={5}
                    value={draft?.index === index ? draft.text : value[index]}
                    onChange={(event) => {
                      const text = event.target.value
                      // Las flechitas mandan un número completo: se aplica al toque; si escribe, se espera al salir
                      if (event.nativeEvent?.inputType) setDraft({ index, text })
                      else change(index, text)
                    }}
                    onBlur={() => {
                      if (draft?.index === index) {
                        if (draft.text !== '') change(index, draft.text)
                        setDraft(null)
                      }
                    }}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' && draft?.index === index) {
                        event.preventDefault()
                        if (draft.text !== '') change(index, draft.text)
                        setDraft(null)
                      }
                    }}
                    className="h-10 w-full min-w-0 bg-transparent px-2 text-sm tabular-nums outline-none"
                    style={{ outline: 'none' }}
                  />
                  <span className="text-muted">%</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
    </div>
  )
}

StageSplitEditor.propTypes = {
  value: PropTypes.arrayOf(PropTypes.number).isRequired,
  onChange: PropTypes.func.isRequired,
  idPrefix: PropTypes.string.isRequired,
}
