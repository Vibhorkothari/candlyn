import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    font-size: 16px;
    scroll-behavior: smooth;
  }

  body {
    font-family: ${props => props.theme.fonts.secondary};
    background-color: ${props => props.theme.colors.background};
    color: ${props => props.theme.colors.text};
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    width: 100%;
    margin: 0;
    padding-top: 80px; /* Compensate for fixed header height */
    overflow-x: hidden; /* Prevent horizontal scroll */
    
    @media (max-width: 768px) {
      padding-top: 70px; /* Smaller header height on mobile */
    }

    @media (max-width: 480px) {
      padding-top: 60px; /* Even smaller header height on small mobile */
    }
  }

  #root {
    width: 100%;
    min-height: 100vh;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: ${props => props.theme.fonts.primary};
    font-weight: 600;
    line-height: 1.2;
    margin-bottom: ${props => props.theme.spacing.md};
  }

  h1 {
    font-size: ${props => props.theme.fontSizes['5xl']};
    font-weight: 700;
  }

  h2 {
    font-size: ${props => props.theme.fontSizes['4xl']};
  }

  h3 {
    font-size: ${props => props.theme.fontSizes['3xl']};
  }

  h4 {
    font-size: ${props => props.theme.fontSizes['2xl']};
  }

  h5 {
    font-size: ${props => props.theme.fontSizes.xl};
  }

  h6 {
    font-size: ${props => props.theme.fontSizes.lg};
  }

  p {
    margin-bottom: ${props => props.theme.spacing.md};
  }

  a {
    color: ${props => props.theme.colors.primary};
    text-decoration: none;
    transition: color 0.3s ease;

    &:hover {
      color: ${props => props.theme.colors.secondary};
    }
  }

  button {
    font-family: inherit;
    cursor: pointer;
    border: none;
    outline: none;
    transition: all 0.3s ease;
  }

  input, textarea, select {
    font-family: inherit;
    outline: none;
  }

  img {
    max-width: 100%;
    height: auto;
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 ${props => props.theme.spacing.lg};
    width: 100%;
    box-sizing: border-box;

    @media (max-width: 768px) {
      padding: 0 ${props => props.theme.spacing.md};
    }

    @media (max-width: 480px) {
      padding: 0 ${props => props.theme.spacing.sm};
    }
  }

  .section {
    padding: ${props => props.theme.spacing['4xl']} 0;
    width: 100%;
    box-sizing: border-box;

    @media (max-width: 768px) {
      padding: ${props => props.theme.spacing['2xl']} 0;
    }

    @media (max-width: 480px) {
      padding: ${props => props.theme.spacing.xl} 0;
    }
  }

  .text-center {
    text-align: center;
  }

  .text-primary {
    color: ${props => props.theme.colors.primary};
  }

  .text-secondary {
    color: ${props => props.theme.colors.secondary};
  }

  .text-accent {
    color: ${props => props.theme.colors.accent};
  }

  .bg-primary {
    background-color: ${props => props.theme.colors.primary};
  }

  .bg-secondary {
    background-color: ${props => props.theme.colors.secondary};
  }

  .bg-accent {
    background-color: ${props => props.theme.colors.accent};
  }

  /* Scrollbar styling */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${props => props.theme.colors.gray[100]};
  }

  ::-webkit-scrollbar-thumb {
    background: ${props => props.theme.colors.primary};
    border-radius: ${props => props.theme.borderRadius.full};
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${props => props.theme.colors.secondary};
  }

  /* Animation classes */
  .fade-in {
    animation: fadeIn 0.6s ease-in-out;
  }

  .slide-up {
    animation: slideUp 0.6s ease-out;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Responsive utilities */
  @media (max-width: 768px) {
    h1 {
      font-size: ${props => props.theme.fontSizes['4xl']};
    }
    
    h2 {
      font-size: ${props => props.theme.fontSizes['3xl']};
    }

    h3 {
      font-size: ${props => props.theme.fontSizes['2xl']};
    }

    h4 {
      font-size: ${props => props.theme.fontSizes.xl};
    }

    h5 {
      font-size: ${props => props.theme.fontSizes.lg};
    }

    h6 {
      font-size: ${props => props.theme.fontSizes.md};
    }
  }

  /* Mobile-specific improvements */
  @media (max-width: 480px) {
    h1 {
      font-size: ${props => props.theme.fontSizes['3xl']};
    }
    
    h2 {
      font-size: ${props => props.theme.fontSizes['2xl']};
    }

    h3 {
      font-size: ${props => props.theme.fontSizes.xl};
    }

    h4 {
      font-size: ${props => props.theme.fontSizes.lg};
    }

    h5 {
      font-size: ${props => props.theme.fontSizes.md};
    }

    h6 {
      font-size: ${props => props.theme.fontSizes.sm};
    }
  }

  /* Responsive grid utilities */
  .responsive-grid {
    display: grid;
    gap: ${props => props.theme.spacing.lg};
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
      gap: ${props => props.theme.spacing.md};
    }

    @media (max-width: 480px) {
      gap: ${props => props.theme.spacing.sm};
    }
  }

  .responsive-flex {
    display: flex;
    gap: ${props => props.theme.spacing.lg};

    @media (max-width: 768px) {
      flex-direction: column;
      gap: ${props => props.theme.spacing.md};
    }

    @media (max-width: 480px) {
      gap: ${props => props.theme.spacing.sm};
    }
  }

  /* Hide/show utilities */
  .hide-mobile {
    @media (max-width: 768px) {
      display: none !important;
    }
  }

  .show-mobile {
    display: none;

    @media (max-width: 768px) {
      display: block !important;
    }
  }

  .hide-tablet {
    @media (max-width: 1024px) and (min-width: 769px) {
      display: none !important;
    }
  }

  .show-tablet {
    display: none;

    @media (max-width: 1024px) and (min-width: 769px) {
      display: block !important;
    }
  }
`;
