import { getSemesterOptions } from '@/services/semesterService';
import type { TranslationKey } from '@/types';
import { semester as traditionalChinese } from '@/i18n/locales/zh-TW/translation.json';
import { semester as english } from '@/i18n/locales/en/translation.json';

const translations = {
  'zh-TW': traditionalChinese,
  en: english,
};

describe('getSemesterOptions', () => {
  it.each([
    ['zh-TW', '116 暑碩', '115 上', '114 暑', '114 下'],
    ['en', "116 Summer Master's", '115 Fall', '114 Summer', '114 Spring'],
  ] as const)(
    'displays codes 0–3 in %s and keeps their original values',
    (language, summerMaster, fall, summer, spring) => {
      const terms = Object.fromEntries(
        Object.entries(translations[language]).map(([key, label]) => [
          `semester.${key}`,
          label,
        ]),
      );
      const translate = (key: TranslationKey) => terms[key];
      const history = {
        '1142': '114下',
        '1160': '116暑碩',
        '1143': '114暑',
        '1151': '115上',
      };

      expect(getSemesterOptions(history, translate)).toEqual([
        { key: '1160', label: summerMaster, value: '1160' },
        { key: '1151', label: fall, value: '1151' },
        { key: '1143', label: summer, value: '1143' },
        { key: '1142', label: spring, value: '1142' },
      ]);
    },
  );

  it('keeps an unknown code visible without trying to translate it', () => {
    const translate = jest.fn();
    expect(getSemesterOptions({ '1179': '1179' }, translate)).toEqual([
      { key: '1179', label: '1179', value: '1179' },
    ]);
    expect(translate).not.toHaveBeenCalled();
  });
});
