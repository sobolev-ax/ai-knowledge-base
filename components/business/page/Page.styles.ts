import styled, { css } from "styled-components";
import type { PageVariant } from "./types";

export const PageRoot = styled.main<{ $variant: PageVariant }>`
  flex: 1;
  color: #20231f;
  background: #f7f6f2;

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

          @media (min-width: 640px) {
            padding: 4rem 2.5rem;
          }
        `}

  [data-theme="dark"] & {
    color: #edf0e9;
    background: #151815;
  }
`;
