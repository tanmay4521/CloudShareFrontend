import React, { useEffect } from 'react'
import HeroSection from '../components/landing/HeroSection'
import FeaturesSection from '../components/landing/FeaturesSection'
import PricingSection from '../components/landing/PricingSection'
import TestomonialSection from '../components/landing/TestomonialSection'
import CTASection from '../components/landing/CTASection'
import Footer from '../components/landing/Footer'
import { features, pricingPlans, testimonials } from '../assets/data'
import { useClerk, useUser } from '@clerk/clerk-react'
import { useNavigate } from 'react-router-dom'

function Landing() {
  const{openSignIn, openSignUp}=useClerk();
  const{isSignedIn}=useUser();
  const navigate=useNavigate();
  useEffect(()=>{
    if(isSignedIn)
    {
      navigate("/dashboard");
    }
  },[isSignedIn, navigate]);
  return (
    <div className="landing-page bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section */}
      <HeroSection openSignIn={openSignIn} openSignUp={openSignUp}/>
      {/* Features Section */}
      <FeaturesSection features={features}/>
      {/* Pricing Section */}
      <PricingSection pricingPlans={pricingPlans} openSignUp={openSignUp}/>
      {/* Testimonials Section */}
      <TestomonialSection testimonials={testimonials}/>
      {/* CTA Section */}
      <CTASection openSignUp={openSignUp}/>
      {/* Footer Section */}
      <Footer/>
    </div>
  )
}

export default Landing