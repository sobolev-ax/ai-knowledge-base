import styled from "styled-components";
import { colors } from "../../_libs_/constants/colors";
import { fontSizes, fontWeights, lineHeights } from "../../_libs_/constants/text";

export const Page = styled.main`
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 5rem 1.5rem;
  background: ${colors.page};
  color: ${colors.text};
`;

export const Card = styled.section`
  width: 100%;
  max-width: 48rem;
  padding: 2rem;
  border: 1px solid #e7e5dc;
  border-radius: 2rem;
  background: ${colors.surface};
  box-shadow: 0 1px 2px rgb(32 35 31 / 5%);

  @media (min-width: 640px) {
    padding: 3.5rem;
  }
`;

export const Eyebrow = styled.p`
  margin: 0 0 1rem;
  color: ${colors.eyebrow};
  font-size: ${fontSizes.small};
  font-weight: ${fontWeights.semibold};
  letter-spacing: 0.2em;
  text-transform: uppercase;
`;

export const Title = styled.h1`
  max-width: 42rem;
  margin: 0;
  font-size: ${fontSizes.display};
  font-weight: ${fontWeights.semibold};
  letter-spacing: -0.025em;
  line-height: ${lineHeights.compact};
`;

export const Description = styled.p`
  max-width: 32rem;
  margin: 1.5rem 0 0;
  color: ${colors.mutedText};
  font-size: ${fontSizes.body};
  line-height: ${lineHeights.body};
`;

export const Actions = styled.div`
  margin-top: 2.25rem;
`;
