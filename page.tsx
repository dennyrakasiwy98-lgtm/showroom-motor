'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, SlidersHorizontal, ArrowUpDown, Calendar, Gauge, RefreshCw, X, MessageSquareCode, ShieldCheck } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getMotorcycles } from '@/utils/db';
import { Motorcycle } from '@/types';

export default function Home() {
  // DB State
  const [allMotors, setAllMotors] = useState<Motorcycle[]>([]);
  const [filteredMotors, setFilteredMotors] = useState<Motorcycle[]>([]);

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedTrans, setSelectedTrans] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedSort, setSelectedSort] = useState('popular');
  const [showFilters, setShowFilters] = useState(false);

  // Load Data
  useEffect(() => {
    const list = getMotorcycles();
    setAllMotors(list);
    setFilteredMotors(list);
  }, []);

  // Filter and Sort Handler
  useEffect(() => {
    let result = [...allMotors];

    // Search Query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (m) =>
          m.brand.toLowerCase().includes(q) ||
          m.model.toLowerCase().includes(q) ||
          m.color.toLowerCase().includes(q)
      );
    }

    // Brand
    if (selectedBrand !== 'All') {
      result = result.filter((m) => m.brand === selectedBrand);
    }

    // Transmission
    if (selectedTrans !== 'All') {
      result = result.filter((m) => m.transmission === selectedTrans);
    }

    // Year
    if (selectedYear !== 'All') {
      result = result.filter((m) => m.year.toString() === selectedYear);
    }

    // Sorting
    if (selectedSort === 'popular') {
      result.sort((a, b) => b.pageViews - a.pageViews);
    } else if (selectedSort === 'price-asc') {
      result.sort((a, b) => a.priceCash - b.priceCash);
    } else if (selectedSort === 'price-desc') {
      result.sort((a, b) => b.priceCash - a.priceCash);
    } else if (selectedSort === 'year-desc') {
      result.sort((a, b) => b.year - a.year);
    } else if (selectedSort === 'odo-asc') {
      result.sort((a, b) => a.odometer - b.odometer);
    }

    setFilteredMotors(result);
  }, [
    allMotors,
    searchQuery,
    selectedBrand,
    selectedTrans,
    selectedYear,
    selectedSort
  ]);

  // Reset Filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedBrand('All');
    setSelectedTrans('All');
    setSelectedYear('All');
    setSelectedSort('popular');
  };

  // Format currency helper
  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Unique years for the filter options
  const availableYears = Array.from(new Set(allMotors.map(m => m.year))).sort((a, b) => b - a);

  return (
    <>
      <Header onOpenFilter={() => setShowFilters(true)} />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Hero / Intro Information */}
        <div className="mb-10 relative overflow-hidden rounded-3xl border border-dark-border/60 shadow-lg shadow-black/20 h-[380px] sm:h-[450px] flex items-center group">
          {/* Full bleed Background Image */}
          <div className="absolute inset-0 w-full h-full">
            <Image 
              src="/images/banner.png" 
              alt="Berbagai jenis Motor second"
              fill
              className="object-cover object-right transition-transform duration-[15s] ease-out group-hover:scale-105"
              priority
            />
            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-dark-bg via-dark-bg/90 sm:via-dark-bg/70 to-transparent"></div>
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
          
          <div className="relative z-10 p-8 sm:p-12 max-w-2xl">
            <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold bg-brand/20 text-brand border border-brand/30 uppercase tracking-widest mb-4 backdrop-blur-md">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Showroom Motor Abadi</span>
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4 drop-shadow-lg">
              Menjual berbagai jenis <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-emerald-400">Motor second</span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed drop-shadow-md">
              Selamat datang di Showroom Motor Abadi. Kami khusus menyediakan dan menjual sepeda motor second pilihan dengan jaminan kualitas terbaik, surat-surat legal lengkap, serta transparansi kondisi 100% untuk kepuasan berkendara Anda.
            </p>
          </div>
        </div>

        {/* Search Bar & Sort Dropdown */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-8 bg-dark-card border border-dark-border/40 p-4 rounded-2xl glass-panel">
          <div className="relative w-full sm:max-w-md">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4.5 w-4.5 text-slate-500" />
            </span>
            <input
              type="text"
              className="w-full bg-dark-bg/60 border border-dark-border text-slate-100 placeholder-slate-500 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-brand"
              placeholder="Cari merek, tipe, atau warna motor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-brand"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
            <div className="flex items-center space-x-2 text-sm text-slate-400 font-semibold w-full sm:w-auto justify-end">
              <ArrowUpDown className="w-4 h-4 text-brand" />
              <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
                className="bg-dark-bg/60 border border-dark-border text-slate-200 text-xs sm:text-sm font-bold rounded-xl px-3 py-2.5 focus:outline-none focus:border-brand"
              >
                <option value="popular">Paling Populer</option>
                <option value="price-asc">Harga Terendah</option>
                <option value="price-desc">Harga Tertinggi</option>
                <option value="year-desc">Tahun Terbaru</option>
                <option value="odo-asc">Kilometer Terendah</option>
              </select>
            </div>
          </div>
        </div>

        {/* Content Layout */}
        <div className="w-full">
            {filteredMotors.length === 0 ? (
              <div className="text-center py-20 bg-dark-card border border-dark-border/40 rounded-2xl glass-panel space-y-4">
                <p className="text-slate-400 text-sm">Tidak menemukan sepeda motor bekas yang cocok dengan kriteria filter Anda.</p>
                <button
                  onClick={handleResetFilters}
                  className="bg-brand hover:bg-brand-hover text-dark-bg font-extrabold text-xs px-5 py-2.5 rounded-xl transition-all"
                >
                  Reset Filter & Cari Ulang
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredMotors.map((motor) => (
                  <div
                    key={motor.id}
                    className="group relative flex flex-col justify-between rounded-2xl border border-dark-border/60 bg-dark-card hover:border-brand/40 transition-all duration-300 overflow-hidden"
                  >
                    {/* The clickable card area (Link) */}
                    <Link
                      href={`/catalog/${motor.id}`}
                      className="absolute inset-0 z-10"
                      aria-label={`Lihat detail ${motor.brand} ${motor.model}`}
                    />

                    {/* Top Content (Image & Details) */}
                    <div>
                      {/* Image Container */}
                      <div className="h-48 w-full bg-dark-bg/25 border-b border-dark-border/40 relative overflow-hidden flex items-center justify-center p-4">
                        <div className="relative w-full h-full transition-transform duration-500 group-hover:scale-105">
                          <Image
                            src={motor.images[0]}
                            alt={motor.model}
                            fill
                            className="object-contain"
                            sizes="(max-w-768px) 100vw, 25vw"
                            priority
                          />
                        </div>

                        {motor.isHotDeal && (
                          <span className="absolute top-4 left-4 z-20 bg-red-500 text-white text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider shadow-sm">
                            Hot Deal
                          </span>
                        )}

                        {/* Status Badges */}
                        <span className={`absolute top-4 right-4 z-20 text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider shadow-sm ${motor.status === 'Ready'
                            ? 'bg-brand text-dark-bg'
                            : motor.status === 'Booked'
                              ? 'bg-amber-500 text-dark-bg'
                              : 'bg-slate-600 text-white'
                          }`}>
                          {motor.status}
                        </span>
                      </div>

                      {/* Body Content */}
                      <div className="p-5 space-y-3">
                        <div>
                          <span className="text-xs text-slate-500 font-semibold uppercase">{motor.brand}</span>
                          <h3 className="text-base font-bold text-slate-200 group-hover:text-brand transition-colors truncate">
                            {motor.model}
                          </h3>
                        </div>

                        {/* Quick Specs Icons */}
                        <div className="grid grid-cols-2 gap-1.5 py-2 border-y border-dark-border/40 text-3xs text-slate-400 font-medium">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-3.5 h-3.5 text-brand" />
                            <span>Tahun {motor.year}</span>
                          </div>
                          <div className="flex items-center space-x-1 justify-end">
                            <Gauge className="w-3.5 h-3.5 text-brand" />
                            <span>{motor.odometer.toLocaleString('id-ID')} Km</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Pricing and Chat Button */}
                    <div className="px-5 pb-5 pt-1.5 relative z-20 flex items-end justify-between gap-2 mt-auto">
                      <div>
                        <span className="text-[10px] text-slate-500 block uppercase font-bold tracking-wider">Harga Tunai</span>
                        <span className="text-base font-black text-brand leading-none">{formatRupiah(motor.priceCash)}</span>
                      </div>
                      <a
                        href={`https://wa.me/6281234567890?text=${encodeURIComponent(`Halo Sales Showroom Motor Abadi, saya tertarik dengan motor ${motor.brand} ${motor.model} (${motor.year}) seharga ${formatRupiah(motor.priceCash)}. Apakah unit ini masih ready?`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1 bg-emerald-500 hover:bg-emerald-600 text-white text-[10px] font-extrabold px-2.5 py-1.5 rounded-lg transition-all duration-200 shadow-md shadow-emerald-500/10 border border-emerald-500/20 transform hover:scale-[1.03]"
                      >
                        <MessageSquareCode className="w-3 h-3" />
                        <span>Chat</span>
                      </a>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>
      </main>

      {/* Main Filters Modal (Drawer) */}
      {showFilters && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
          <div className="w-4/5 max-w-xs bg-dark-bg border-l border-dark-border h-full flex flex-col p-4 sm:p-5 overflow-y-auto space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-dark-border/40">
              <span className="text-sm font-bold text-slate-200 flex items-center space-x-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-brand" />
                <span>Filter Lanjutan</span>
              </span>
              <button
                onClick={() => setShowFilters(false)}
                className="text-slate-400 hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Brand Filter */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Merek</label>
              <div className="grid grid-cols-3 gap-1.5">
                {['All', 'Honda', 'Yamaha', 'Kawasaki', 'Vespa'].map((b) => (
                  <button
                    key={b}
                    onClick={() => setSelectedBrand(b)}
                    className={`py-1.5 text-[11px] font-semibold rounded-lg border text-center transition-all ${selectedBrand === b
                        ? 'border-brand bg-brand/10 text-brand'
                        : 'border-dark-border bg-dark-bg/20 text-slate-400'
                      }`}
                  >
                    {b === 'All' ? 'Semua' : b}
                  </button>
                ))}
              </div>
            </div>

            {/* Transmission */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Transmisi</label>
              <div className="grid grid-cols-3 gap-1.5">
                {['All', 'Automatic', 'Manual'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedTrans(t)}
                    className={`py-1.5 text-[11px] font-semibold rounded-lg border text-center transition-all ${selectedTrans === t
                        ? 'border-brand bg-brand/10 text-brand'
                        : 'border-dark-border bg-dark-bg/20 text-slate-400'
                      }`}
                  >
                    {t === 'All' ? 'Semua' : t === 'Automatic' ? 'Matic' : 'Manual'}
                  </button>
                ))}
              </div>
            </div>

            {/* Year */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Tahun Motor</label>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  onClick={() => setSelectedYear('All')}
                  className={`py-1.5 text-[11px] font-semibold rounded-lg border text-center transition-all ${selectedYear === 'All'
                      ? 'border-brand bg-brand/10 text-brand'
                      : 'border-dark-border bg-dark-bg/20 text-slate-400'
                    }`}
                >
                  Semua
                </button>
                {availableYears.map((y) => (
                  <button
                    key={y}
                    onClick={() => setSelectedYear(y.toString())}
                    className={`py-1.5 text-[11px] font-semibold rounded-lg border text-center transition-all ${selectedYear === y.toString()
                        ? 'border-brand bg-brand/10 text-brand'
                        : 'border-dark-border bg-dark-bg/20 text-slate-400'
                      }`}
                  >
                    {y}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-dark-border/40 flex gap-3">
              <button
                onClick={handleResetFilters}
                className="flex-1 py-2 bg-dark-card border border-dark-border rounded-lg text-xs font-bold text-slate-400 hover:bg-dark-border/30 transition-all cursor-pointer"
              >
                Reset
              </button>
              <button
                onClick={() => setShowFilters(false)}
                className="flex-1 py-2 bg-brand hover:bg-brand-hover text-dark-bg rounded-lg text-xs font-extrabold transition-all cursor-pointer"
              >
                Terapkan
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
