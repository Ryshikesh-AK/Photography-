"use client";

import React from 'react';
import { CircularGallery, GalleryItem } from '@/components/ui/circular-gallery';

const galleryData: GalleryItem[] = [
  {
    common: 'THE BRUTALIST ECHO',
    binomial: 'STRUCTURE / TOKYO',
    photo: {
      url: '/Galleryphotos/2102bc3028de3c9634e1ecb82ef6b3c2.jpg',
      text: 'brutalist concrete structure in Tokyo',
      pos: '50% 50%',
      by: 'Alexandre Souêtre'
    }
  },
  {
    common: 'MONOLITH V',
    binomial: 'SILENCE / BERLIN',
    photo: {
      url: '/Galleryphotos/22cf7dab2426e67d9f2cab2214efb527.jpg',
      text: 'towering glass and steel monolith building',
      pos: '50% 50%',
      by: 'Clément Roy'
    }
  },
  {
    common: 'OBSIDIAN SHORE',
    binomial: 'COAST / ICELAND',
    photo: {
      url: '/Galleryphotos/4b4612e4392b838d53aaa48742a169cf.jpg',
      text: 'dramatic black sand shore of Iceland',
      pos: '50% 50%',
      by: 'Martin Wettstein'
    }
  },
  {
    common: 'CONCRETE SHADOWS',
    binomial: 'FORMS / PARIS',
    photo: {
      url: '/Galleryphotos/50ceabe6d9fca75ea0b22ff4bf421b8b.jpg',
      text: 'shadowy concrete forms in Paris',
      pos: '50% 50%',
      by: 'Jean-Luc'
    }
  },
  {
    common: 'SILENT ARCH',
    binomial: 'GEOMETRY / ROME',
    photo: {
      url: '/Galleryphotos/56d0dbd1653cb138ea5e1e6e27bcd2ce.jpg',
      text: 'classical stone archways and shadows',
      pos: '50% 50%',
      by: 'Marco R.'
    }
  },
  {
    common: 'URBAN VORTEX',
    binomial: 'LINES / NEW YORK',
    photo: {
      url: '/Galleryphotos/59a00cb4417b927a26807650cfba51c2.jpg',
      text: 'skyscrapers converging into the sky',
      pos: '50% 50%',
      by: 'Sarah Jenkins'
    }
  },
  {
    common: 'OBSIDIAN DUNE',
    binomial: 'DESERT / NAMIBIA',
    photo: {
      url: '/Galleryphotos/5d1cd81810e09a5c2484913218c142cf.jpg',
      text: 'dark desert sand dunes at sunset',
      pos: '50% 50%',
      by: 'Elena Rostova'
    }
  },
  {
    common: 'STEEL FOREST',
    binomial: 'REFLECTION / SEOUL',
    photo: {
      url: '/Galleryphotos/6a35ad54d5b5fdadb5566a1fc8eeebd7.jpg',
      text: 'modern glass skyscraper reflections in Seoul',
      pos: '50% 50%',
      by: 'Ji-Hun Kim'
    }
  },
  {
    common: 'TECTONIC RIFT',
    binomial: 'LANDSCAPE / CHILE',
    photo: {
      url: '/Galleryphotos/6fbbae3e62a3718c3af0f85cdbdcb8d8.jpg',
      text: 'mountain ranges and sharp valleys in Chile',
      pos: '50% 50%',
      by: 'Luis C.'
    }
  },
  {
    common: 'COBALT HORIZON',
    binomial: 'VOID / NORWAY',
    photo: {
      url: '/Galleryphotos/7247f965ee934356df881b8da9609244.jpg',
      text: 'deep blue waters and cold mist in Norway',
      pos: '50% 50%',
      by: 'Anette S.'
    }
  },
  {
    common: 'LINEAR PASSAGE',
    binomial: 'HORIZON / GREECE',
    photo: {
      url: '/Galleryphotos/8d0968ed080c025b6c4878acb20150a1.jpg',
      text: 'geometric white walls against blue sky',
      pos: '50% 50%',
      by: 'Nikos P.'
    }
  },
  {
    common: 'MONOLITHIC CUBE',
    binomial: 'SPACE / MADRID',
    photo: {
      url: '/Galleryphotos/9a8e5f3c7f86378b747563309fee40b1.jpg',
      text: 'square concrete building in Madrid',
      pos: '50% 50%',
      by: 'Carlos M.'
    }
  },
  {
    common: 'VELVET FOG',
    binomial: 'MOISTURE / SCOTLAND',
    photo: {
      url: '/Galleryphotos/cbd357ce41a5acea3985150938472a3d.jpg',
      text: 'rolling foggy hills in the Scottish Highlands',
      pos: '50% 50%',
      by: 'Fiona M.'
    }
  },
  {
    common: 'BRUTALIST HEAVEN',
    binomial: 'HEIGHTS / MILAN',
    photo: {
      url: '/Galleryphotos/d8fcaa1cfe8aa1ab175b5cf8792353b2.jpg',
      text: 'tall concrete structure rising up',
      pos: '50% 50%',
      by: 'Giovanni B.'
    }
  },
  {
    common: 'DESERT MONOLITH',
    binomial: 'SHAPE / ARIZONA',
    photo: {
      url: '/Galleryphotos/db64857d06cc6c1ba9cb0a7ffe96a9e1.jpg',
      text: 'huge sandstone monument under desert sun',
      pos: '50% 50%',
      by: 'Wyatt E.'
    }
  },
  {
    common: 'ETERNAL SHORES',
    binomial: 'SANDS / OREGON',
    photo: {
      url: '/Galleryphotos/ee7ee33fce907e31f8049de6db01bc03.jpg',
      text: 'rugged cliffs meeting Pacific ocean',
      pos: '50% 50%',
      by: 'Clara W.'
    }
  }
];

const CircularGalleryDemo = () => {
  return (
    // This outer container provides the scrollable height
    <section id="archives" className="w-full max-w-[100vw] overflow-x-hidden bg-background text-primary" style={{ height: '250vh' }}>
      {/* This inner container sticks to the top while scrolling */}
      <div className="w-full h-screen sticky top-0 flex flex-col items-center justify-center overflow-hidden">
        <div className="text-center mb-8 absolute top-16 z-10">
          <h1 className="text-4xl font-bold tracking-tight uppercase">Gallery</h1>
          <p className="text-white/60 text-sm mt-2">Scroll or drag to rotate the gallery</p>
        </div>
        <div className="w-full h-full">
          <CircularGallery items={galleryData} bend={3} borderRadius={0.05} />
        </div>
      </div>
    </section>
  );
};

export default CircularGalleryDemo;
