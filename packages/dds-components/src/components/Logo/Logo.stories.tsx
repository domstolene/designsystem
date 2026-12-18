import preview from '#.storybook/preview';
import { useState } from 'react';

import { type Language } from '../../i18n/translation.types';
import { categoryHtml, commonArgTypes, htmlArgType } from '../../storybook';
import { Box, VStack } from '../layout';
import { ToggleBar, ToggleRadio } from '../ToggleBar';
import { Logo } from './Logo';
import * as logos from './logo-configs';

const logoOptions = logos;
const languages: Array<Language> = ['nb', 'no', 'nn', 'en', 'se'];

const meta = preview.meta({
  title: 'dds-components/Components/Logo',
  component: Logo,
  argTypes: {
    ...commonArgTypes,
    mode: {
      options: ['light', 'dark'],
      control: { type: 'select' },
    },
    logo: {
      options: Object.keys(logoOptions),
      mapping: logoOptions,
      control: { type: 'select' },
    },
    as: {
      control: false,
    },
    height: {
      control: { type: 'number' },
      table: categoryHtml,
    },
    width: {
      control: { type: 'number' },
      table: categoryHtml,
    },
    loading: htmlArgType,
  },
  render: args => {
    const [lang, setLang] = useState<Language>('nb');
    const supportsI18n = 'variants' in args.logo;
    const activeLang = args.language ?? lang;

    if (!supportsI18n) {
      return <Logo {...args} />;
    }

    return (
      <VStack gap="x1">
        <Box marginInline=" auto 0" width="fit-content">
          <ToggleBar size="xsmall" purpose="secondary" label="Språk">
            {languages.map(language => (
              <ToggleRadio
                key={language}
                value={language}
                checked={lang === language}
                onChange={() => setLang(language)}
                label={language}
              />
            ))}
          </ToggleBar>
        </Box>
        <Logo {...args} language={activeLang} />
      </VStack>
    );
  },
});

export default meta;

export const Preview = meta.story({
  args: {
    logo: logos.courtsLogoi18nModes,
  },
});

export const SupremeCourt = meta.story({
  name: 'Norges Høyesterett',
  args: {
    logo: logos.supremeLogoi18nCoatModes,
  },
});
