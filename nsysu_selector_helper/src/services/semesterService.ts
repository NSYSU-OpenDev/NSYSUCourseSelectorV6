import type { AcademicYear, TranslationKey } from '@/types';

const semesterKeys: Partial<Record<string, TranslationKey>> = {
  0: 'semester.summerMaster',
  1: 'semester.fall',
  2: 'semester.spring',
  3: 'semester.summer',
};

export const getSemesterOptions = (
  history: AcademicYear['history'],
  translate: (key: TranslationKey) => string,
) =>
  Object.keys(history)
    .sort((a, b) => b.localeCompare(a))
    .map((semester) => {
      const key = semesterKeys[semester.slice(-1)];
      return {
        key: semester,
        label: key ? `${semester.slice(0, -1)} ${translate(key)}` : semester,
        value: semester,
      };
    });
