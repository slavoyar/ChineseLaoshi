import { marketingFontVariables } from '../../marketing-fonts';
import { StudyApp } from '../study-app';

export function generateStaticParams() {
  return [{ slug: [] }];
}

export default function StudyPage() {
  return (
    <div className={`${marketingFontVariables} h-full min-h-0`}>
      <StudyApp />
    </div>
  );
}
