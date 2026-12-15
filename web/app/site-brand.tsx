import styles from './site-brand.module.css';

type SiteBrandProps = {
  /** `onDark` for transparent headers over hero imagery */
  tone?: 'default' | 'onDark';
  className?: string;
};

export function SiteBrand({ tone = 'default', className }: SiteBrandProps) {
  const classes = [styles.brand, tone === 'onDark' ? styles.onDark : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <a className={classes} href="/" lang="zh-Hans">
      中国老师
    </a>
  );
}
