import type { Translations } from '../../i18n/types';
import type { UserRole } from '../../rules/types';

interface RoleSelectorProps {
  dict: Translations;
  role: UserRole;
  compact?: boolean;
  onSelectRole: (role: UserRole) => void;
}

const ROLES: UserRole[] = ['patient', 'caregiver', 'professional'];

export function RoleSelector({
  dict,
  role,
  compact = false,
  onSelectRole,
}: RoleSelectorProps) {
  if (compact) {
    return (
      <div
        className="role-bar-compact no-print"
        role="radiogroup"
        aria-label={dict.ui.roleSelector.title}
      >
        <span className="role-bar-label">{dict.ui.roleSelector.title}</span>
        <div className="role-bar-buttons">
          {ROLES.map((r) => (
            <button
              key={r}
              type="button"
              role="radio"
              aria-checked={role === r}
              className={role === r ? 'role-pill is-selected' : 'role-pill'}
              onClick={() => onSelectRole(r)}
            >
              {dict.ui.roleSelector.options[r].label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <section
      className="card role-selector-card no-print"
      aria-labelledby="role-selector-title"
    >
      <div className="role-selector-header">
        <h2 id="role-selector-title" className="role-selector-title">
          {dict.ui.roleSelector.title}
        </h2>
        <p className="role-selector-helper">{dict.ui.roleSelector.helper}</p>
      </div>
      <div className="role-grid" role="radiogroup" aria-labelledby="role-selector-title">
        {ROLES.map((r) => (
          <button
            key={r}
            type="button"
            role="radio"
            aria-checked={role === r}
            className={role === r ? 'role-card is-selected' : 'role-card'}
            onClick={() => onSelectRole(r)}
          >
            <span className="choice-title">{dict.ui.roleSelector.options[r].label}</span>
            <span className="choice-desc">{dict.ui.roleSelector.options[r].desc}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
