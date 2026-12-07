import { type I18n } from '@lingui/core';
import { Column, Container, Row } from 'react-email';
import { Link } from 'src/components/Link';
import { ShadowText } from 'src/components/ShadowText';

const footerContainerStyle = {
  marginTop: '12px',
};

type FooterProps = {
  i18n: I18n;
};

export const Footer = ({ i18n }: FooterProps) => {
  return (
    <Container style={footerContainerStyle}>
      <Row>
        <Column>
          <ShadowText>
            <Link
              href="https://nortdesk.com/"
              value={i18n._('Website')}
              aria-label={i18n._("Visit Nortdesk's website")}
            />
          </ShadowText>
        </Column>
        <Column>
          <ShadowText>
            <Link
              href="mailto:support@nortdesk.com"
              value={i18n._('Support')}
              aria-label={i18n._('Contact Nortdesk support')}
            />
          </ShadowText>
        </Column>
        <Column>
          <ShadowText>
            <Link
              href="https://nortdesk.com/terms"
              value={i18n._('Terms of Service')}
              aria-label={i18n._("Read Nortdesk's terms of service")}
            />
          </ShadowText>
        </Column>
        <Column>
          <ShadowText>
            <Link
              href="https://nortdesk.com/privacy"
              value={i18n._('Privacy Policy')}
              aria-label={i18n._("Read Nortdesk's privacy policy")}
            />
          </ShadowText>
        </Column>
      </Row>
      <ShadowText>Nortdesk</ShadowText>
    </Container>
  );
};
