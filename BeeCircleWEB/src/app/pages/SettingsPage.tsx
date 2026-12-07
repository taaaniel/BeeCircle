import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Typography from '@mui/material/Typography';
import { useId } from 'react';
import { LanguageFlag } from '../../design-system/atoms';
import { isLocale, localeNames, locales, useLocale } from '../../design-system/i18n';
import { useAppMessages } from '../../shared/i18n';
import { usePermissions } from '../../shared/permissions';
import {
  LanguageLabel,
  LanguageOption,
  LanguageOptions,
  SettingsRoot,
  SettingsSection,
} from './SettingsPage.styles';

/** Personal settings for every signed-in user; association settings only with permission. */
export function SettingsPage() {
  const { t } = useAppMessages();
  const { locale, setLocale } = useLocale();
  const { can } = usePermissions();
  const languageId = useId();
  const languageHintId = useId();
  const associationId = useId();

  return (
    <SettingsRoot>
      <SettingsSection aria-labelledby={languageId}>
        <Typography id={languageId} variant="h3" component="h2">
          {t.settings.language}
        </Typography>
        <Typography id={languageHintId} variant="body2" color="textSecondary">
          {t.settings.languageDescription}
        </Typography>
        <RadioGroup
          aria-labelledby={languageId}
          aria-describedby={languageHintId}
          value={locale}
          onChange={(event) => {
            if (isLocale(event.target.value)) setLocale(event.target.value);
          }}
        >
          <LanguageOptions>
            {locales.map((code) => (
              <LanguageOption
                key={code}
                value={code}
                control={<Radio />}
                label={
                  <LanguageLabel>
                    <LanguageFlag locale={code} size={20} />
                    <span lang={code}>{localeNames[code]}</span>
                  </LanguageLabel>
                }
              />
            ))}
          </LanguageOptions>
        </RadioGroup>
      </SettingsSection>
      {can('settings.association') && (
        <SettingsSection aria-labelledby={associationId}>
          <Typography id={associationId} variant="h3" component="h2">
            {t.settings.association}
          </Typography>
          <Typography variant="body2" color="textSecondary">
            {t.settings.associationDescription}
          </Typography>
        </SettingsSection>
      )}
    </SettingsRoot>
  );
}
