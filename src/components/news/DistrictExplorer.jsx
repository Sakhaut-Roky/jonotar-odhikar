"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import { MapPin, ArrowRight, Compass, Search } from "lucide-react";
import {
  DIVISIONS,
  districtsByDivision,
  upazilasByDistrict,
} from "@/lib/districts";
import EditorialStory from "./EditorialStory";

export default function DistrictExplorer({ articles = [] }) {
  const router = useRouter();
  const [division, setDivision] = useState("dhaka");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedUpazila, setSelectedUpazila] = useState("");

  const divisionDistricts = useMemo(() => districtsByDivision(division), [division]);
  const districtUpazilas = useMemo(
    () => (selectedDistrict ? upazilasByDistrict(selectedDistrict) : []),
    [selectedDistrict]
  );

  const regionalStories = articles
    .filter((a) => a.category === "jela-songbad" || (a.districts && a.districts.length > 0))
    .slice(0, 4);
  const nationalStories = articles
    .filter((a) => a.category === "bangladesh")
    .slice(0, 4);
  const displayStories =
    regionalStories.length > 0
      ? regionalStories
      : nationalStories.length > 0
      ? nationalStories
      : articles.slice(0, 4);

  const handleGo = (e) => {
    e.preventDefault();
    const q = new URLSearchParams();
    if (division) q.set("division", division);
    if (selectedDistrict) q.set("district", selectedDistrict);
    if (selectedUpazila) q.set("upazila", selectedUpazila);
    const qs = q.toString();
    router.push(`/category/jela-songbad${qs ? `?${qs}` : ""}`);
  };

  return (
    <section
      aria-label="সারাদেশ"
      className="py-8 border-t border-[#e2e0d8] dark:border-[#1E3156]"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
        <div className="flex items-center gap-2.5">
          <span className="h-7 w-1.5 rounded-full bg-[#123175] dark:bg-[#D4A33A]" />
          <h2 className="font-display-bn text-2xl sm:text-[28px] font-black text-[#0B1F4D] dark:text-white flex items-center gap-2">
            <span>সারাদেশ</span>
            <MapPin className="h-5 w-5 text-[#C61E24]" />
          </h2>
          <span className="hidden sm:inline text-xs font-semibold text-[#475569] dark:text-slate-400">
            · ৮ বিভাগ · ৬৪ জেলা · সকল উপজেলা
          </span>
        </div>

        <Link
          href="/category/jela-songbad"
          className="inline-flex items-center gap-1 text-xs font-extrabold text-[#123175] dark:text-[#E8C05A] hover:text-[#C61E24] transition-colors"
        >
          <span>সব এলাকার সংবাদ</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive 3-Level Cascade (বিভাগ + জেলা + উপজেলা) */}
        <div className="lg:col-span-4 rounded-xl border-t-4 border-t-[#D4A33A] border border-[#123175]/30 bg-gradient-to-b from-[#123175] to-[#071536] text-white p-5 shadow-md">
          <div className="flex items-center gap-2 pb-3 border-b border-white/15">
            <Compass className="h-5 w-5 text-[#E8C05A]" />
            <h3 className="text-base font-extrabold">বিভাগ · জেলা · উপজেলা খুঁজুন</h3>
          </div>

          {/* 8 Division Pills */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {DIVISIONS.map((div) => (
              <button
                key={div.id}
                type="button"
                onClick={() => {
                  setDivision(div.id);
                  setSelectedDistrict("");
                  setSelectedUpazila("");
                }}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                  division === div.id
                    ? "bg-[#C61E24] text-white shadow ring-1 ring-[#E8C05A]"
                    : "bg-white/12 text-white/90 hover:bg-white/25"
                }`}
              >
                {div.name}
              </button>
            ))}
          </div>

          {/* Direct District Links inside selected division */}
          <div className="mt-3.5 flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
            {divisionDistricts.map((d) => (
              <button
                key={d.slug}
                type="button"
                onClick={() => {
                  setSelectedDistrict(d.slug);
                  setSelectedUpazila("");
                }}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  selectedDistrict === d.slug
                    ? "bg-[#E8C05A] text-[#0B1F4D] font-extrabold"
                    : "bg-white/10 text-white hover:bg-white/25"
                }`}
              >
                {d.name}
              </button>
            ))}
          </div>

          {/* 3-Level Form: বিভাগ -> জেলা -> উপজেলা */}
          <form onSubmit={handleGo} className="mt-4 pt-4 border-t border-white/15 space-y-2.5">
            <select
              value={selectedDistrict}
              onChange={(e) => {
                setSelectedDistrict(e.target.value);
                setSelectedUpazila("");
              }}
              aria-label="জেলা নির্বাচন করুন"
              className="w-full rounded-lg bg-white text-[#111827] px-3 py-2 text-xs font-semibold focus:outline-none"
            >
              <option value="">জেলা নির্বাচন করুন…</option>
              {divisionDistricts.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.name}
                </option>
              ))}
            </select>

            <select
              value={selectedUpazila}
              onChange={(e) => setSelectedUpazila(e.target.value)}
              disabled={!selectedDistrict}
              aria-label="উপজেলা নির্বাচন করুন"
              className="w-full rounded-lg bg-white text-[#111827] px-3 py-2 text-xs font-semibold focus:outline-none disabled:opacity-65"
            >
              <option value="">
                {selectedDistrict ? "উপজেলা নির্বাচন করুন (সকল উপজেলা)" : "আগে জেলা নির্বাচন করুন"}
              </option>
              {districtUpazilas.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#C61E24] hover:bg-[#D4A33A] hover:text-[#0B1F4D] px-4 py-2 text-xs font-extrabold text-white transition-colors"
            >
              <Search className="h-3.5 w-3.5" />
              সংবাদ দেখুন
            </button>
          </form>
        </div>

        {/* Right: Live District News Stories Grid */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {displayStories.map((story) => (
            <EditorialStory key={story.id} story={story} />
          ))}
        </div>
      </div>
    </section>
  );
}
