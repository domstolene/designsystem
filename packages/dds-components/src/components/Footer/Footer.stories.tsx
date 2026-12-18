import preview from '#.storybook/preview';

import {
  Grid,
  GridChild,
  Link,
  Paragraph,
  supremeLogoi18nVerticalOnDark,
} from '../..';
import { Icon } from '../Icon';
import { FacebookIcon, InstagramIcon, LinkedInIcon } from '../Icon/icons';
import { VisuallyHidden } from '../VisuallyHidden';

import {
  Footer,
  FooterLeft,
  FooterList,
  FooterListGroup,
  FooterListHeader,
  FooterLogo,
  FooterSocialsGroup,
  FooterSocialsList,
} from '.';

const meta = preview.meta({
  title: 'dds-components/Components/Footer',
  component: Footer,
});

export default meta;

const socials = (
  <FooterSocialsGroup>
    <FooterListHeader>Følg oss</FooterListHeader>
    <FooterSocialsList>
      <li>
        <Link href="/" style={{ display: 'block' }}>
          <Icon icon={FacebookIcon} style={{ display: 'block' }} />
          <VisuallyHidden>Facebook</VisuallyHidden>
        </Link>
      </li>
      <li>
        <Link href="/" style={{ display: 'block' }}>
          <Icon icon={InstagramIcon} style={{ display: 'block' }} />
          <VisuallyHidden>Instagram</VisuallyHidden>
        </Link>
      </li>
      <li>
        <Link href="/" style={{ display: 'block' }}>
          <Icon icon={LinkedInIcon} style={{ display: 'block' }} />
          <VisuallyHidden>LinkedIn</VisuallyHidden>
        </Link>
      </li>
    </FooterSocialsList>
  </FooterSocialsGroup>
);

export const Preview = meta.story({
  render: args => (
    <Footer {...args}>
      <Grid
        as="div"
        rowGap={{
          xs: 'var(--dds-spacing-x2-5)',
          sm: 'var(--dds-spacing-x2-5)',
        }}
      >
        <GridChild
          columnsOccupied={{
            xs: '1/-1',
            sm: '1/3',
            md: '1/4',
            lg: '1/4',
            xl: '1/4',
          }}
        >
          <FooterLeft>
            <FooterLogo hideBreakpoint="xs" />
            {socials}
          </FooterLeft>
        </GridChild>
        <GridChild
          columnsOccupied={{
            xs: '1/-1',
            sm: '4/6',
            md: '7/10',
            lg: '7/10',
            xl: '7/10',
          }}
        >
          <FooterListGroup>
            <FooterListHeader>Kontakt oss</FooterListHeader>
            <FooterList>
              <li>
                <Link href="/">Kontakt</Link>
              </li>
              <li>
                <Link href="/">Finn domstol</Link>
              </li>
            </FooterList>
          </FooterListGroup>
        </GridChild>
        <GridChild
          columnsOccupied={{
            xs: '1/-1',
            sm: '6/9',
            md: '10/13',
            lg: '10/13',
            xl: '10/13',
          }}
        >
          <FooterListGroup>
            <FooterListHeader>Om nettstedet</FooterListHeader>
            <FooterList>
              <li>
                <Link href="/">Personvern</Link>
              </li>
              <li>
                <Link href="/">Tilgjengelighetserklæring</Link>
              </li>
              <li>
                <Link href="/">Lenke</Link>
              </li>
            </FooterList>
          </FooterListGroup>
        </GridChild>
      </Grid>
    </Footer>
  ),
});

export const FourColumns = meta.story({
  render: args => (
    <Footer {...args}>
      <Grid
        as="div"
        rowGap={{
          xs: 'var(--dds-spacing-x2-5)',
          sm: 'var(--dds-spacing-x2-5)',
        }}
      >
        <GridChild
          columnsOccupied={{
            xs: '1/-1',
            sm: '1/-1',
            md: '1/4',
            lg: '1/4',
            xl: '1/4',
          }}
        >
          <FooterLeft>
            <FooterLogo hideBreakpoint="sm" />
            <FooterSocialsGroup>
              <FooterListHeader>Følg oss</FooterListHeader>
              <FooterSocialsList>
                <li>
                  <Link href="/" htmlProps={{ title: 'Facebook' }}>
                    <Icon icon={FacebookIcon} />
                    <VisuallyHidden>Facebook</VisuallyHidden>
                  </Link>
                </li>
                <li>
                  <Link href="/" htmlProps={{ title: 'Instagram' }}>
                    <Icon icon={InstagramIcon} />
                    <VisuallyHidden>Instagram</VisuallyHidden>
                  </Link>
                </li>
                <li>
                  <Link href="/" htmlProps={{ title: 'LinkedIn' }}>
                    <Icon icon={LinkedInIcon} />
                    <VisuallyHidden>LinkedIn</VisuallyHidden>
                  </Link>
                </li>
              </FooterSocialsList>
            </FooterSocialsGroup>
          </FooterLeft>
        </GridChild>
        <GridChild
          columnsOccupied={{
            xs: '1/-1',
            sm: '1/-1',
            md: '4/8',
            lg: '4/7',
            xl: '4/7',
          }}
        >
          <FooterListGroup>
            <FooterListHeader>Adresse</FooterListHeader>
            <div>
              <Paragraph withMargins>Org.nr: 000 000 000</Paragraph>
              <Paragraph withMargins>Postadresse: Bla bla bla</Paragraph>
              <Paragraph withMargins>0000 Byen</Paragraph>
            </div>
          </FooterListGroup>
        </GridChild>
        <GridChild
          columnsOccupied={{
            xs: '1/-1',
            sm: '1/-1',
            md: '8/10',
            lg: '7/10',
            xl: '7/10',
          }}
        >
          <FooterListGroup>
            <FooterListHeader>Kontakt oss</FooterListHeader>
            <FooterList>
              <li>
                <Link href="/">Kontakt</Link>
              </li>
              <li>
                <Link href="/">Finn domstol</Link>
              </li>
            </FooterList>
          </FooterListGroup>
        </GridChild>
        <GridChild
          columnsOccupied={{
            xs: '1/-1',
            sm: '1/-1',
            md: '10/13',
            lg: '10/13',
            xl: '10/13',
          }}
        >
          <FooterListGroup>
            <FooterListHeader>Om nettstedet</FooterListHeader>
            <FooterList>
              <li>
                <Link href="/">Personvern</Link>
              </li>
              <li>
                <Link href="/">Tilgjengelighetserklæring</Link>
              </li>
              <li>
                <Link href="/">Lenke</Link>
              </li>
            </FooterList>
          </FooterListGroup>
        </GridChild>
      </Grid>
    </Footer>
  ),
});

const exampleStyle = (
  <style>
    {`
  .story-padding {
    padding: var(--dds-spacing-x2);
  }
  `}
  </style>
);

export const Address = meta.story({
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  decorators: [
    Story => (
      <>
        <Story />
        {exampleStyle}
      </>
    ),
  ],
  render: args => (
    <Footer {...args} className="story-padding">
      <FooterListGroup>
        <FooterListHeader>Domstoladministrasjonen</FooterListHeader>
        <div>
          <Paragraph withMargins>Org.nr: 000 000 000</Paragraph>
          <Paragraph withMargins>Postadresse: Bla bla bla</Paragraph>
          <Paragraph withMargins>0000 Byen</Paragraph>
        </div>
      </FooterListGroup>
    </Footer>
  ),
});

export const Logo = meta.story({
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  decorators: [
    Story => (
      <>
        <Story />
        {exampleStyle}
      </>
    ),
  ],
  render: args => (
    <Footer {...args} className="story-padding">
      <FooterLogo />
    </Footer>
  ),
});

export const LogoSupreme = meta.story({
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  decorators: [
    Story => (
      <>
        <Story />
        {exampleStyle}
      </>
    ),
  ],
  render: args => (
    <Footer {...args} className="story-padding">
      <FooterLogo logo={supremeLogoi18nVerticalOnDark} />
    </Footer>
  ),
});

export const CustomLogo = meta.story({
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  decorators: [
    Story => (
      <>
        <Story />
        {exampleStyle}
      </>
    ),
  ],
  render: args => (
    <Footer {...args} className="story-padding">
      <FooterLogo>
        <img alt="Elsa" src="Elsa-logo-hoy.png" />
      </FooterLogo>
    </Footer>
  ),
});

export const ListHeader = meta.story({
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  decorators: [
    Story => (
      <>
        <Story />
        {exampleStyle}
      </>
    ),
  ],
  render: args => (
    <Footer {...args} className="story-padding">
      <FooterListHeader>Om nettstedet</FooterListHeader>
    </Footer>
  ),
});

export const Left = meta.story({
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  decorators: [
    Story => (
      <>
        <Story />
        {exampleStyle}
      </>
    ),
  ],
  render: args => (
    <Footer {...args} className="story-padding">
      <FooterLeft>
        <FooterLogo />
        {socials}
      </FooterLeft>
    </Footer>
  ),
});
export const ListExample = meta.story({
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  decorators: [
    Story => (
      <>
        <Story />
        {exampleStyle}
      </>
    ),
  ],
  name: 'List',
  render: args => (
    <Footer {...args} className="story-padding">
      <FooterListGroup>
        <FooterListHeader>Om nettstedet</FooterListHeader>
        <FooterList>
          <li>
            <Link href="/">Personvern</Link>
          </li>
          <li>
            <Link href="/">Tilgjengelighetserklæring</Link>
          </li>
          <li>
            <Link href="/">Lenke</Link>
          </li>
        </FooterList>
      </FooterListGroup>
    </Footer>
  ),
});

export const Socials = meta.story({
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  decorators: [
    Story => (
      <>
        <Story />
        {exampleStyle}
      </>
    ),
  ],
  render: args => (
    <Footer {...args} className="story-padding">
      {socials}
    </Footer>
  ),
});
