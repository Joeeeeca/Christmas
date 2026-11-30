"use client";

import { useState, useEffect } from "react";
import { Heart, Facebook, Sparkles } from "lucide-react";
import { useFadeInOnScroll } from "@/lib/useFadeInOnScroll";
import { FairyLights } from "./fairy-lights";
import { Helmet } from "react-helmet-async";
import donationData from "@/content/donation.json"; // CMS data

export default function DonationSocialSection() {
  const [facebookLoaded, setFacebookLoaded] = useState(false);

  // Load SociableKIT script
  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://widgets.sociablekit.com/facebook-page-posts/widget.js";
    script.defer = true;
    script.onload = () => setFacebookLoaded(true);
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const title = useFadeInOnScroll();
  const donationCard = useFadeInOnScroll();
  const facebookCard = useFadeInOnScroll();

  return (
    <section className="relative py-20 px-4 overflow-hidden">
      <Helmet>
        <title>{donationData.title} | Highfield Road Christmas Lights 🎄</title>
      </Helmet>

      <div className="absolute top-0 left-0 w-full z-10">
        <FairyLights />
      </div>

      <div className="container mx-auto max-w-6xl relative z-20">
        {/* Title */}
        <div
          ref={title.ref}
          className={`flex flex-col items-center transition-all duration-700 ${
            title.isVisible ? "fade-in-up" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="flex flex-wrap items-center justify-center gap-3 mb-4 text-center">
            <Sparkles className="w-8 h-8 text-christmas-gold animate-pulse" />
            <h2 className="text-4xl font-bold text-white">
              {donationData.title}
            </h2>
            <Sparkles className="w-8 h-8 text-christmas-gold animate-pulse" />
          </div>
        </div>

<div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-8">
   {/* ❤️ Donation Card */}
  <div
    ref={donationCard.ref}
    className={`rounded-2xl p-6 bg-slate-800/60 backdrop-blur-lg border border-red-500/30 flex flex-col transition-all duration-700 ${
      donationCard.isVisible ? "fade-in-up" : "opacity-0 translate-y-6"
    }`}
  >
    <div className="flex items-center gap-3 mb-4">
      <Heart className="w-6 h-6 text-red-400" />
      <h3 className="text-2xl font-bold text-white">
        {donationData.donationTitle}
      </h3>
    </div>

    <p className="text-slate-300 mb-6">
      {donationData.donationText}
    </p>

    {/* Main Donation Section */}
    <div className="relative flex-1 flex flex-col items-center justify-center text-center rounded-xl overflow-hidden border border-red-500/20 bg-gradient-to-b from-red-950/30 to-slate-900/70 px-6 py-12">

      {/* Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center">

        {/* Heart Icon */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-red-500/20 rounded-full blur-xl animate-pulse" />

          <div className="relative w-28 h-28 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center">
            <Heart className="w-14 h-14 text-red-400 fill-red-400/20" />

            <Sparkles className="absolute -top-2 -right-2 w-7 h-7 text-christmas-gold animate-pulse" />
            <Sparkles className="absolute bottom-0 -left-3 w-5 h-5 text-christmas-gold" />
          </div>
        </div>

        <span className="text-christmas-gold text-xs font-semibold tracking-widest uppercase mb-4">
          Giving Back This Christmas
        </span>

        <h4 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-tight">
          Small Donations.
          <span className="block text-red-400">
            Big Difference.
          </span>
        </h4>

        <p className="text-slate-300 leading-relaxed max-w-md mb-4">
          This Christmas, help us raise vital funds for
          Mountbatten Isle of Wight and support the incredible
          work they do for our local community.
        </p>

        <p className="text-slate-400 text-sm max-w-sm mb-8">
          Every donation, no matter how big or small, helps
          make a difference to those who need it most.
        </p>

        {/* Donate Button */}
        <a
          href={donationData.donationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white text-lg font-bold px-10 py-4 shadow-lg shadow-red-500/20 hover:shadow-red-500/40 hover:scale-105 transition-all duration-300"
        >
          <Heart className="w-5 h-5 group-hover:fill-white transition-all" />
          Donate Now
          <span aria-hidden="true">↗</span>
        </a>

        <p className="text-xs text-slate-400 mt-4">
          Secure donations through Enthuse
        </p>

        <div className="w-20 h-px bg-gradient-to-r from-transparent via-red-400/50 to-transparent my-8" />

        <p className="text-sm text-slate-300 italic">
          Together, we can make Christmas a little brighter.
        </p>

      </div>
    </div>

    <p className="text-center text-sm text-slate-400 mt-6">
      Thank you for being part of our Christmas tradition. ❤️
    </p>
  </div>


  {/* 💙 Facebook Updates */}
  <div
    ref={facebookCard.ref}
    className={`rounded-2xl p-6 bg-slate-800/60 backdrop-blur-lg border border-blue-500/30 flex flex-col transition-all duration-700 ${
      facebookCard.isVisible ? "fade-in-up" : "opacity-0 translate-y-6"
    }`}
  >
    {/* Facebook Header */}
    <div className="flex items-center gap-4 mb-5">
      <div className="relative shrink-0">
        <div className="absolute inset-0 bg-blue-500/30 blur-xl rounded-full" />

        <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/20">
          <Facebook className="w-7 h-7 text-white" />
        </div>
      </div>

      <div className="flex-1">
        <h3 className="text-2xl font-bold text-white">
          Latest Updates
        </h3>

        <p className="text-blue-400 text-sm">
          Stay connected with us
        </p>
      </div>

      <Sparkles className="w-6 h-6 text-blue-400 animate-pulse shrink-0" />
    </div>

    <p className="text-slate-300 leading-relaxed mb-6">
      From behind-the-scenes preparations to magical
      Christmas moments, keep up with everything
      happening at Highfield Road.
    </p>

    {/* Facebook Widget Container */}
    <div className="relative flex-1 rounded-xl border border-blue-500/20 bg-gradient-to-b from-blue-950/30 to-slate-900/70 p-3">

      {/* Feed Label */}
      <div className="flex items-center gap-2 px-2 py-3 mb-2">
        <span className="w-2 h-2 rounded-full bg-blue-400" />

        <span className="text-xs font-semibold tracking-widest uppercase text-blue-300">
          From Our Facebook Page
        </span>
      </div>

      {/* Existing Facebook Widget */}
      {!facebookLoaded ? (
        <a
          href={donationData.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          <img
            src="/images/facebook-preview.png"
            alt="Visit our Facebook page"
            className="w-full rounded-xl"
          />
        </a>
      ) : (
        <div
          className="w-full rounded-xl overflow-hidden border border-blue-500/20 bg-slate-900/50"
          style={{
            height: "420px",
            overflowY: "auto",
            scrollbarWidth: "thin",
            scrollbarColor: "#3b82f6 transparent",
          }}
        >
          <iframe
            src="https://widgets.sociablekit.com/facebook-page-posts/iframe/25622068"
            title="Highfield Road Christmas Lights Facebook posts"
            frameBorder="0"
            style={{
              width: "100%",
              height: "1000px",
              border: "none",
            }}
          />
        </div>
      )}

      <p className="text-xs text-slate-400 text-center mt-4 px-2">
        For our most recent updates, visit our Facebook
        page directly.
      </p>
    </div>

    {/* Facebook Button */}
    <a
      href={donationData.facebookUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group mt-6 inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold px-6 py-4 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-[1.02] transition-all duration-300"
    >
      <Facebook className="w-5 h-5" />
      Follow us on Facebook
      <span aria-hidden="true">↗</span>
    </a>

    <p className="text-center text-sm text-slate-400 mt-5">
      A little Christmas magic in your news feed. ✨
    </p>
  </div>

</div>
</div>
    </section>
  );
}
