import React from "react";
import { useEffect } from "react";
import Head from "next/head";
import Layouts from "@layouts/Layouts";
import dynamic from "next/dynamic";

import { getSortedPostsData } from "@library/posts";
import { getSortedProjectsData } from "@library/projects";
import { getSortedTeamData } from "@library/team";

import { circleText } from "@common/utilits";

//import HeroSection from "@components/sections/Hero";
import ServicesSection from "@components/sections/Services";
import AboutSection from "@components/sections/About";
import ShowcaseSection from "@components/sections/Showcase";
import TeamSection from "@components/sections/Team";
import VideoSection from "@components/sections/Video";
import CountersSection from "@components/sections/Counters";
import CallToActionSection from "@components/sections/CallToAction";
import LatestPostsSection from "@components/sections/LatestPosts";
import PartnersSection from "@components/sections/Partners"

const HeroSection = dynamic( () => import("@components/sections/Hero"), { ssr: false } );
const TickerSlider = dynamic( () => import("@components/sliders/Ticker"), { ssr: false } );
const TestimonialSlider = dynamic( () => import("@components/sliders/Testimonial"), { ssr: false } );

const Home1 = (props) => {
  useEffect(() => {
    circleText();
  }, []);

  return (
    <>
      <Head>
        <title>BIOLYNX & TIC BÉNIN - Équipements Médicaux, Installation et Maintenance au Bénin</title>
        <meta name="description" content="BIOLYNX & TIC BÉNIN, votre partenaire de confiance pour les équipements médicaux au Bénin depuis 2014. Distribution, installation et maintenance de dispositifs médicaux, production d'oxygène médical et construction hospitalière." />
        <meta name="keywords" content="équipements médicaux Bénin, dispositifs médicaux, oxygène médical, installation hospitalière, maintenance médicale, fluides médicaux, construction hôpital, BIOLYNX, TIC BÉNIN, matériel médical Afrique, CHU Bénin, équipement hospitalier" />
        <meta name="author" content="BIOLYNX & TIC BÉNIN" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="fr" />
        <meta name="geo.region" content="BJ" />
        <meta name="geo.country" content="Bénin" />
        <meta name="geo.placename" content="Cotonou, Bénin" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://biolynx-tic-benin.com/" />
        <meta property="og:title" content="BIOLYNX & TIC BÉNIN - Équipements Médicaux au Bénin" />
        <meta property="og:description" content="Spécialiste en équipements médicaux au Bénin depuis 2014. Distribution, installation, maintenance et production d'oxygène médical pour les infrastructures hospitalières." />
        <meta property="og:image" content="/images/biolynx-og-image.jpg" />
        <meta property="og:locale" content="fr_BJ" />
        <meta property="og:site_name" content="BIOLYNX & TIC BÉNIN" />
        
        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://biolynx-tic-benin.com/" />
        <meta property="twitter:title" content="BIOLYNX & TIC BÉNIN - Équipements Médicaux au Bénin" />
        <meta property="twitter:description" content="Votre partenaire de confiance pour les équipements médicaux au Bénin. Distribution, installation et maintenance depuis 2014." />
        <meta property="twitter:image" content="/images/biolynx-twitter-image.jpg" />
        
        {/* Additional SEO */}
        <meta name="theme-color" content="#2c5aa0" />
        <meta name="msapplication-TileColor" content="#2c5aa0" />
        <link rel="canonical" href="https://biolynx-tic-benin.com/" />
        
        {/* Structured Data for Medical Business */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalBusiness",
              "name": "BIOLYNX & TIC BÉNIN",
              "description": "Distribution d'équipements médicaux, installation et maintenance de dispositifs médicaux, production d'oxygène médical",
              "url": "https://biolynx-tic-benin.com",
              "logo": "/images/logo-biolynx.png",
              "image": "/images/biolynx-hero-image.jpg",
              "telephone": "+229-XX-XX-XX-XX",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Adresse BIOLYNX",
                "addressLocality": "Cotonou",
                "addressCountry": "BJ"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "6.3703",
                "longitude": "2.3912"
              },
              "foundingDate": "2014",
              "areaServed": {
                "@type": "Country",
                "name": "Bénin"
              },
              "serviceType": [
                "Distribution d'équipements médicaux",
                "Installation de dispositifs médicaux",
                "Maintenance d'équipements hospitaliers",
                "Production d'oxygène médical",
                "Installation de fluides médicaux",
                "Construction hospitalière"
              ],
              "sameAs": [
                "https://facebook.com/biolynx-tic-benin",
                "https://linkedin.com/company/biolynx-tic-benin"
              ]
            })
          }}
        />
      </Head>
      <Layouts>
      <>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <TickerSlider />
        <ShowcaseSection projects={props.projects} />
        <TeamSection team={props.team} />
        <TestimonialSlider />
        <VideoSection />
        <CountersSection />
        <CallToActionSection />
        <LatestPostsSection posts={props.posts} />
        <PartnersSection />
      </>
    </Layouts>
    </>
  );
};
export default Home1;

export async function getStaticProps() {
  const allPosts = getSortedPostsData();
  const allProjects = getSortedProjectsData();
  const allTeam = getSortedTeamData();

  return {
    props: {
      posts: allPosts,
      projects: allProjects,
      team: allTeam
    }
  }
}