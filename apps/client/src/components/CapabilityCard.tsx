import styles from './CapabilityCard.module.css';

const fields = [
  {
    label: 'Purpose',
    value:
      ‘Map fragmented product ecosystems into one picture \u2014 the kind engineering can build from, business can trust, and users don’t have to fight against.’,
  },
  {
    label: 'Inputs',
    value:
      'A scoped problem. Cross-functional access: engineering, business, users. A feedback loop during delivery, not after.',
  },
  {
    label: 'Behavior',
    value:
      'Reads the system before touching the screen. Builds reusable foundations over one-off fixes. Structures handoffs so what ships matches what was designed.',
  },
  {
    label: 'Constraint',
    value:
      'Won't execute strategy or repetitive work without a defined scope and a check-in structure to stay anchored.',
  },
];

const successStat = {
  label: 'Success',
  headline: '4 → 1',
  detail:
    'CMX — 4 separate offer tool backlogs collapsed into 1 unified capability set; IT intake accelerated; leadership shifted strategy on design-led evidence.',
};

export default function CapabilityCard() {
  return (
    <section className={styles.card} aria-label="Capability specification">
      <header className={styles.cardHeader}>
        <span className="label">Capability Spec</span>
        <h2 className={styles.cardTitle}>Nina Vital / Lead Product Designer</h2>
      </header>

      <dl className={styles.fieldList}>
        {fields.map(({ label, value }) => (
          <div className={styles.field} key={label}>
            <dt className={styles.fieldLabel}>{label}</dt>
            <dd className={styles.fieldValue}>{value}</dd>
          </div>
        ))}

        <div className={[styles.field, styles.successField].join(' ')}>
          <dt className={styles.fieldLabel}>{successStat.label}</dt>
          <dd className={styles.successContent}>
            <span className={styles.successStat} aria-label="4 backlogs to 1">
              {successStat.headline}
            </span>
            <p className={styles.successDetail}>{successStat.detail}</p>
          </dd>
        </div>
      </dl>
    </section>
  );
}
