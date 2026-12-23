import Link from "next/link";
import styled, { css } from "styled-components";
import {
  colors,
  fontFamilies,
  fontSizes,
  fontWeights,
  lineHeights,
} from "@constants";
import type { DesignVariant } from "./types";

export const GalleryContainer = styled.div`
  width: 100%;
  max-width: 64rem;
  margin-inline: auto;
`;

export const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: ${colors.mutedText};
  font-size: ${fontSizes.small};
  font-weight: ${fontWeights.medium};
  transition: color 150ms ease;

  &:hover {
    color: ${colors.text};
  }

  &:focus-visible {
    border-radius: 2px;
    outline: 2px solid ${colors.text};
    outline-offset: 4px;
  }

  [data-theme="dark"] & {
    color: #cbd5e1;

    &:hover {
      color: #f8fafc;
    }

    &:focus-visible {
      outline-color: #f8fafc;
    }
  }
`;

export const GalleryIntro = styled.header`
  max-width: 42rem;
  margin-block: 2.5rem;

  @media (min-width: 640px) {
    margin-bottom: 3.5rem;
  }
`;

export const GalleryEyebrow = styled.p`
  margin: 0 0 0.75rem;
  color: ${colors.eyebrow};
  font-size: ${fontSizes.small};
  font-weight: ${fontWeights.semibold};
  letter-spacing: 0.2em;
  text-transform: uppercase;

  [data-theme="dark"] & {
    color: #94a3b8;
  }
`;

export const GalleryTitle = styled.h1`
  margin: 0;
  font-size: 2.25rem;
  font-weight: ${fontWeights.semibold};
  letter-spacing: -0.025em;

  @media (min-width: 640px) {
    font-size: 3rem;
  }
`;

export const GalleryDescription = styled.p`
  margin: 1rem 0 0;
  color: ${colors.mutedText};
  font-size: ${fontSizes.body};
  line-height: ${lineHeights.body};

  [data-theme="dark"] & {
    color: #cbd5e1;
  }
`;

export const DesignsGrid = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

export const DesignCard = styled.article`
  display: flex;
  min-height: 14rem;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  padding: 1.5rem;
  border: 1px solid #cbd5e1;
  border-radius: 1rem;
  background: ${colors.surface};

  @media (min-width: 640px) {
    padding: 1.75rem;
  }

  [data-theme="dark"] & {
    border-color: #334155;
    background: #1f2937;
  }
`;

export const DesignInfo = styled.div``;

export const DesignName = styled.h2`
  margin: 0;
  font-weight: ${fontWeights.semibold};
`;

export const DesignDescription = styled.p`
  margin: 0.5rem 0 0;
  color: ${colors.eyebrow};
  font-size: ${fontSizes.small};
  line-height: ${lineHeights.body};

  [data-theme="dark"] & {
    color: #94a3b8;
  }
`;

export const DesignButton = styled.button<{ $variant: DesignVariant }>`
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  justify-content: center;
  margin-top: 2rem;
  padding: 0.625rem 1.25rem;
  border: 1px solid transparent;
  border-radius: 9999px;
  font-family: ${fontFamilies.sans};
  font-size: ${fontSizes.small};
  font-weight: ${fontWeights.semibold};
  cursor: pointer;
  transition:
    background-color 200ms ease,
    border-color 200ms ease,
    color 200ms ease,
    transform 200ms ease;

  &:focus-visible {
    outline: 2px solid ${colors.primary};
    outline-offset: 4px;
  }

  ${({ $variant }) => {
    switch ($variant) {
      case "primary":
        return css`
          background: ${colors.primary};
          color: ${colors.onPrimary};
          box-shadow: 0 8px 20px rgb(35 65 107 / 18%);

          &:hover {
            transform: translateY(-2px);
            background: ${colors.primaryHover};
          }
        `;
      case "outline":
        return css`
          border-color: ${colors.secondaryBorder};
          background: ${colors.surface};
          color: ${colors.primary};

          &:hover {
            border-color: ${colors.primary};
            background: ${colors.secondaryHover};
          }
        `;
      case "soft":
        return css`
          background: #e8f1fc;
          color: ${colors.primary};

          &:hover {
            background: #d7e7fa;
          }
        `;
      case "dark":
        return css`
          border-radius: 0.75rem;
          background: ${colors.text};
          color: ${colors.onPrimary};

          &:hover {
            background: #334155;
          }
        `;
      case "text":
        return css`
          background: transparent;
          color: ${colors.primary};
          text-decoration: underline;
          text-decoration-color: #7c9bc2;
          text-decoration-thickness: 2px;
          text-underline-offset: 4px;

          &:hover {
            background: #f1f5f9;
          }
        `;
      case "accent":
        return css`
          background: #93c5fd;
          color: #10213a;
          box-shadow: 0 6px 16px rgb(35 65 107 / 16%);

          &:hover {
            background: #bfdbfe;
          }
        `;
    }
  }}
`;
