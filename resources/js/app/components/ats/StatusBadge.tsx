export type ApplicationStatus =
  | 'Application Submitted'
  | 'Under Review'
  | 'Missing Requirements'
  | 'For Interview'
  | 'Hired'
  | 'Not Qualified';

const STATUS_CONFIG: Record<
  ApplicationStatus,
  { bg: string; text: string; border: string; dot: string; label: string }
> = {
  'Application Submitted': {
    bg: '#F9FAFB', text: '#374151', border: '#E5E7EB', dot: '#6B7280',
    label: 'Application Submitted',
  },
  'Under Review': {
    bg: '#EFF6FF', text: '#1D4ED8', border: '#BFDBFE', dot: '#3B82F6',
    label: 'Under Review',
  },
  'Missing Requirements': {
    bg: '#FFF7ED', text: '#C2410C', border: '#FED7AA', dot: '#F97316',
    label: 'Missing Requirements',
  },
  'For Interview': {
    bg: '#F5F3FF', text: '#6D28D9', border: '#DDD6FE', dot: '#8B5CF6',
    label: 'For Interview',
  },
  'Hired': {
    bg: '#ECFDF5', text: '#065F46', border: '#A7F3D0', dot: '#059669',
    label: 'Hired',
  },
  'Not Qualified': {
    bg: '#FEF2F2', text: '#991B1B', border: '#FECACA', dot: '#EF4444',
    label: 'Not Qualified',
  },
};

export function StatusBadge({
  status,
  size = 'md',
}: {
  status: ApplicationStatus;
  size?: 'sm' | 'md' | 'lg';
}) {
  const c = STATUS_CONFIG[status];
  const fontSize = size === 'sm' ? '9px' : size === 'lg' ? '13px' : '10px';
  const px = size === 'sm' ? '6px' : size === 'lg' ? '10px' : '8px';
  const py = size === 'sm' ? '2px' : size === 'lg' ? '5px' : '3px';
  const dotSize = size === 'sm' ? '5px' : size === 'lg' ? '8px' : '6px';

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border font-semibold"
      style={{
        background: c.bg,
        color: c.text,
        borderColor: c.border,
        fontSize,
        paddingLeft: px,
        paddingRight: px,
        paddingTop: py,
        paddingBottom: py,
      }}
    >
      <span
        className="rounded-full shrink-0"
        style={{ width: dotSize, height: dotSize, background: c.dot, display: 'inline-block' }}
      />
      {c.label}
    </span>
  );
}

export { STATUS_CONFIG };
