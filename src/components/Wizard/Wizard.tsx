import { Icon } from '../../utils/icons';
import './Wizard.css';

/** Mirrors Figma Shared "Wizard" Step + Indicator (State: Incompleted, Active, Completed; Hovered; Disabled; Label, Description). An ordered list; the current step has aria-current="step". */
export interface WizardStep { id: string; label: string; description?: string }
export interface WizardProps { steps: WizardStep[]; current: number; /** Lets people jump back to completed steps. */ onStepClick?: (index: number) => void; label?: string }

export function Wizard({ steps, current, onStepClick, label = 'Progress' }: WizardProps) {
  return (
    <nav aria-label={label}>
      <ol className="eff-wizard">
        {steps.map((s, i) => {
          const state = i < current ? 'completed' : i === current ? 'active' : 'incomplete';
          const content = (
            <>
              <span className="eff-wizard__indicator" aria-hidden="true">{state === 'completed' ? <Icon name="check" size={20} /> : i + 1}</span>
              <span className="eff-wizard__text">
                <span className="eff-wizard__label">{s.label}<span className="eff-visually-hidden">{state === 'completed' ? ', completed' : state === 'incomplete' ? ', not started' : ''}</span></span>
                {s.description && <span className="eff-wizard__desc">{s.description}</span>}
              </span>
            </>
          );
          return (
            <li key={s.id} className={`eff-wizard__step eff-wizard__step--${state}`} aria-current={state === 'active' ? 'step' : undefined}>
              {state === 'completed' && onStepClick ? <button type="button" className="eff-wizard__btn" onClick={() => onStepClick(i)}>{content}</button> : <span className="eff-wizard__btn">{content}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
