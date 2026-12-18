import { type Property } from 'csstype';

import { createTexts, useTranslation } from '../../i18n';
import { type BaseComponentProps } from '../../types';
import { cn } from '../../utils';
import { Contrast } from '../layout';
import { Link } from '../Typography';
import styles from './SkipToContent.module.css';

export type SkipToContentProps = BaseComponentProps<
  HTMLAnchorElement,
  {
    /** Teksten som vises i lenka.
     * @default "Hopp til hovedinnhold"
     */
    text?: string;
    /**Spesifiserer hvor det skal hoppes til via `id`-attributtet til innholdet. */
    href: string;
    /**Avstand fra top i nærmeste posisjonert container.
     * @default 0
     */
    top?: Property.Top;
  }
>;

export const SkipToContent = ({
  text,
  top = 0,
  id,
  className,
  htmlProps,
  style,
  ...rest
}: SkipToContentProps) => {
  const { t } = useTranslation();

  const linkText = text ?? t(texts.skipToContent);
  return (
    <Contrast
      padding="x0.25"
      position="absolute"
      textAlign="center"
      overflow="hidden"
      height="1px"
      width="1px"
      className={cn(className, styles.wrapper)}
      style={style}
      top={top}
    >
      <Link {...rest} {...htmlProps} id={id} typographyType="body-short-medium">
        {linkText}
      </Link>
    </Contrast>
  );
};

SkipToContent.displayName = 'SkipToContent';

const texts = createTexts({
  skipToContent: {
    no: 'Hopp til hovedinnhold',
    nb: 'Hopp til hovedinnhold',
    nn: 'Hopp til hovudinnhald',
    en: 'Skip to main content',
    se: 'Njuike váldosisdollui',
  },
});
