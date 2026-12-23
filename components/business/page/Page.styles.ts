import styled, { css } from "styled-components";
import { breakpoints, colors } from "@constants";
import type { PageVariant } from "./types";

export const PageRoot = styled.main<{ $variant: PageVariant }>`
  flex: 1;
  color: ${colors.text};
  background: ${colors.page};

  ${({ $variant }) =>
    $variant === "home"
      ? css`
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2rem;
          padding: 5rem 1.5rem;
        `
      : css`
          padding: 3rem 1.5rem;

          @media (min-width: ${breakpoints.sm}) {
            padding: 4rem 2.5rem;
          }
        `}

  [data-theme="dark"] & {
    color: ${colors.darkTextStrong};
    background: ${colors.darkPageSurface};
  }
`;
