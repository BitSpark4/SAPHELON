/**
 * Root Application component providing global SVG definitions,
 * theme management context, automatic scroll-to-top on route changes,
 * and comprehensive multi-page declarative routing.
 * Aligned with SAPHELON-Content-Plan.md Section 2.
 */

import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import styles from './App.module.css';
import { BrandDefs, ScrollToTop, PageSeo } from './components';
import {
  HomePage,
  AboutPage,
  ServicesHubPage,
  ServiceDetailPage,
  IndustriesPage,
  ApproachPage,
  CareersPage,
  ContactPage,
  PrivacyPolicyPage,
  TermsOfUsePage,
  NotFoundPage,
  LogoGuidelinesPage,
} from './pages';
import { ROUTES } from './constants';

export const App: React.FC = () => {
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'contour');
    try {
      localStorage.removeItem('saphelon-theme');
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageSeo />
      <div className={styles.app}>
        {/* Global SVG Symbol Definitions for S Logo and Gradients */}
        <BrandDefs />

        {/* Declarative Multi-Page Route Definitions */}
        <Routes>
          {/* 01 Home */}
          <Route path={ROUTES.home} element={<HomePage />} />

          {/* 02 About Us (includes Company Overview) */}
          <Route path={ROUTES.about} element={<AboutPage />} />

          {/* Legacy Company Overview redirect to unified About Us page */}
          <Route
            path={ROUTES.overview}
            element={<Navigate to={ROUTES.about} replace />}
          />

          {/* 03 Services Hub */}
          <Route path={ROUTES.services} element={<ServicesHubPage />} />

          {/* 04 Industrial Automation */}
          <Route
            path={ROUTES.industrialAutomation}
            element={<ServiceDetailPage slug="industrial-automation" />}
          />

          {/* 05 IIoT & Industry 4.0 */}
          <Route
            path={ROUTES.iiotIndustry40}
            element={<ServiceDetailPage slug="iiot-industry-4-0" />}
          />

          {/* 06 Artificial Intelligence */}
          <Route
            path={ROUTES.artificialIntelligence}
            element={<ServiceDetailPage slug="artificial-intelligence" />}
          />

          {/* 07 Software Solutions & Application Modernisation */}
          <Route
            path={ROUTES.softwareSolutions}
            element={<ServiceDetailPage slug="software-solutions" />}
          />

          {/* 05 Control Panel Design */}
          <Route
            path={ROUTES.controlPanelDesign}
            element={<ServiceDetailPage slug="control-panel-design" />}
          />

          {/* 06 Plant, Electrical & Mechanical Engineering */}
          <Route
            path={ROUTES.plantEngineering}
            element={<ServiceDetailPage slug="plant-engineering" />}
          />

          {/* Legacy / Dedicated Application Modernisation */}
          <Route
            path={ROUTES.applicationModernisation}
            element={<ServiceDetailPage slug="application-modernisation" />}
          />

          {/* 07 Technical Support, AMC & Validation */}
          <Route
            path={ROUTES.technicalSupportValidation}
            element={<ServiceDetailPage slug="technical-support-validation" />}
          />

          {/* 08 Pharmaceutical & CSV Solutions */}
          <Route
            path={ROUTES.pharmaceuticalCsv}
            element={<ServiceDetailPage slug="pharmaceutical-csv" />}
          />

          {/* Dynamic Service Sub-route */}
          <Route path="/services/:slug" element={<ServiceDetailPage />} />

          {/* 09 Industries */}
          <Route path={ROUTES.industries} element={<IndustriesPage />} />

          {/* 10 Our Approach */}
          <Route path={ROUTES.approach} element={<ApproachPage />} />

          {/* Careers */}
          <Route path={ROUTES.careers} element={<CareersPage />} />

          {/* 11 Contact Us */}
          <Route path={ROUTES.contact} element={<ContactPage />} />

          {/* Legal Pages */}
          <Route path={ROUTES.privacyPolicy} element={<PrivacyPolicyPage />} />
          <Route path={ROUTES.termsOfUse} element={<TermsOfUsePage />} />

          {/* Brand Logo Guidelines */}
          <Route path={ROUTES.guidelines} element={<LogoGuidelinesPage />} />

          {/* 404 Catch-All */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
